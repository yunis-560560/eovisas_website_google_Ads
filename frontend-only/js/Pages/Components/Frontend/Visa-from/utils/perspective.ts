declare const cv: any;

export interface Point {
    x: number;
    y: number;
}

export type WarpSource = HTMLImageElement | HTMLCanvasElement;

export function detectCorners(contour: any) {

    const peri = cv.arcLength(contour, true);
    const approx = new cv.Mat();

    cv.approxPolyDP(
        contour,
        approx,
        peri * 0.02,
        true
    );

    contour.delete();

    if (
        approx.rows === 4 &&
        cv.isContourConvex(approx)
    ) {
        return approx;
    }

    approx.delete();
    return null;
}

/**
 * Sort four points into [top-left, top-right, bottom-right, bottom-left]
 * so the warp always maps the quad the same way round.
 */
export function orderCorners(points: Point[]): Point[] {

    const sum = (p: Point) => p.x + p.y;
    const diff = (p: Point) => p.x - p.y;

    const tl = points.reduce((a, b) => (sum(b) < sum(a) ? b : a));
    const br = points.reduce((a, b) => (sum(b) > sum(a) ? b : a));
    const tr = points.reduce((a, b) => (diff(b) > diff(a) ? b : a));
    const bl = points.reduce((a, b) => (diff(b) < diff(a) ? b : a));

    return [tl, tr, br, bl];

}

/**
 * Corners inset from the image edges — the starting quad when
 * auto detection finds nothing usable.
 */
export function defaultCorners(
    width: number,
    height: number,
    inset = 0.08
): Point[] {

    const dx = width * inset;
    const dy = height * inset;

    return [
        { x: dx, y: dy },
        { x: width - dx, y: dy },
        { x: width - dx, y: height - dy },
        { x: dx, y: height - dy },
    ];

}

/**
 * Locate the document outline in an image. Returns null when nothing
 * convincing is found, so the caller can fall back to defaultCorners().
 */
export function autoDetectCorners(source: WarpSource): Point[] | null {

    if (typeof cv === "undefined" || !cv.Mat) {
        return null;
    }
    const src = cv.imread(source);

    const gray = new cv.Mat();
    const blurred = new cv.Mat();
    const edges = new cv.Mat();
    const contours = new cv.MatVector();
    const hierarchy = new cv.Mat();

    try {

        cv.cvtColor(src, gray, cv.COLOR_RGBA2GRAY);

        cv.GaussianBlur(
            gray,
            blurred,
            new cv.Size(5, 5),
            0
        );

        cv.Canny(
            blurred,
            edges,
            60,
            180
        );

        const kernel = cv.getStructuringElement(
            cv.MORPH_RECT,
            new cv.Size(5, 5)
        );

        cv.morphologyEx(
            edges,
            edges,
            cv.MORPH_CLOSE,
            kernel
        );

        kernel.delete();

        cv.findContours(
            edges,
            contours,
            hierarchy,
            cv.RETR_LIST,
            cv.CHAIN_APPROX_SIMPLE
        );

        const imageArea = src.cols * src.rows;

        const passportRatio = 125 / 88;

        let bestCorners: Point[] | null = null;
        let bestArea = 0;

        for (let i = 0; i < contours.size(); i++) {

            const contour = contours.get(i);

            const area = cv.contourArea(contour);

            if (area < imageArea * 0.20) {
                contour.delete();
                continue;
            }

            const rotated = cv.minAreaRect(contour);

            contour.delete();

            let width = rotated.size.width;
            let height = rotated.size.height;

            if (width < height) {
                [width, height] = [height, width];
            }

            const ratio = width / height;

            if (Math.abs(ratio - passportRatio) > 0.25) {
                continue;
            }

            const coverage =
                (width * height) / imageArea;

            if (coverage < 0.55 || coverage > 0.95) {
                continue;
            }

            const margin = 10;

            const cx = rotated.center.x;
            const cy = rotated.center.y;

            if (
                cx - width / 2 < margin ||
                cy - height / 2 < margin ||
                cx + width / 2 > src.cols - margin ||
                cy + height / 2 > src.rows - margin
            ) {
                continue;
            }

            let rawPoints: any;

            // Different OpenCV.js builds expose different APIs
            if (typeof cv.boxPoints === "function") {

                rawPoints = cv.boxPoints(rotated);

            } else if (
                cv.RotatedRect &&
                typeof cv.RotatedRect.points === "function"
            ) {

                rawPoints = cv.RotatedRect.points(rotated);

            } else {

                console.warn("boxPoints() not available");

                continue;
            }

            const points: Point[] = [];

            if (rawPoints.data32F) {

                for (let j = 0; j < 4; j++) {

                    points.push({
                        x: rawPoints.data32F[j * 2],
                        y: rawPoints.data32F[j * 2 + 1]
                    });

                }

                rawPoints.delete?.();

            } else {

                for (const p of rawPoints) {

                    points.push({
                        x: p.x,
                        y: p.y
                    });

                }

            }

            if (area > bestArea) {

                bestArea = area;
                bestCorners = orderCorners(points);

            }

        }

        return bestCorners;

    } catch (error) {

        console.error(error);

        return null;

    } finally {

        src.delete();
        gray.delete();
        blurred.delete();
        edges.delete();
        contours.delete();
        hierarchy.delete();

    }

}

/**
 * Flatten the quad described by `corners` into a straight rectangle,
 * removing the perspective skew of a hand-held photo.
 */
export function warpToCanvas(
    source: WarpSource,
    corners: Point[]
): HTMLCanvasElement {

    const [tl, tr, br, bl] = orderCorners(corners);

    const distance = (a: Point, b: Point) =>
        Math.hypot(a.x - b.x, a.y - b.y);

    const width = Math.round(
        Math.max(distance(tl, tr), distance(bl, br))
    );

    const height = Math.round(
        Math.max(distance(tl, bl), distance(tr, br))
    );

    const canvas = document.createElement("canvas");

    canvas.width = Math.max(width, 1);
    canvas.height = Math.max(height, 1);

    const src = cv.imread(source);

    const dst = new cv.Mat();

    const srcTri = cv.matFromArray(4, 2, cv.CV_32F, [
        tl.x, tl.y,
        tr.x, tr.y,
        br.x, br.y,
        bl.x, bl.y,
    ]);

    const dstTri = cv.matFromArray(4, 2, cv.CV_32F, [
        0, 0,
        canvas.width - 1, 0,
        canvas.width - 1, canvas.height - 1,
        0, canvas.height - 1,
    ]);

    try {

        const transform = cv.getPerspectiveTransform(srcTri, dstTri);

        cv.warpPerspective(
            src,
            dst,
            transform,
            new cv.Size(canvas.width, canvas.height),
            cv.INTER_LINEAR,
            cv.BORDER_CONSTANT,
            new cv.Scalar(255, 255, 255, 255)
        );

        cv.imshow(canvas, dst);

        const ctx = canvas.getContext("2d");

        if (ctx) {

            const pixel = ctx.getImageData(
                Math.floor(canvas.width / 2),
                Math.floor(canvas.height / 2),
                1,
                1
            ).data;

        }

        transform.delete();

    } catch (e: any) {

        throw e;

    } finally {

        src.delete();
        dst.delete();
        srcTri.delete();
        dstTri.delete();

    }

    return canvas;

}

/*
 * The upload validator rejects anything over 1 MB, so the warped image has
 * to come in comfortably under that while still leaving the MRZ readable.
 */
const MAX_OUTPUT_EDGE = 1600;
const MAX_OUTPUT_BYTES = 900 * 1024;

function encode(canvas: HTMLCanvasElement, quality: number): Promise<Blob> {

    return new Promise((resolve, reject) => {

        canvas.toBlob(image => {

            if (!image) {
                reject(new Error("Unable to create image."));
                return;
            }

            resolve(image);

        }, "image/jpeg", quality);

    });

}

/**
 * Shrink the canvas so its longest edge fits `maxEdge`.
 */
function limitCanvasSize(
    canvas: HTMLCanvasElement,
    maxEdge: number
): HTMLCanvasElement {

    const longest = Math.max(canvas.width, canvas.height);

    if (longest <= maxEdge) {
        return canvas;
    }

    const scale = maxEdge / longest;

    const resized = document.createElement("canvas");

    resized.width = Math.round(canvas.width * scale);
    resized.height = Math.round(canvas.height * scale);

    const context = resized.getContext("2d");

    if (!context) {
        return canvas;
    }

    context.imageSmoothingEnabled = true;
    context.imageSmoothingQuality = "high";

    context.drawImage(canvas, 0, 0, resized.width, resized.height);

    return resized;

}

/**
 * Warp the quad and hand back a JPEG ready for upload/validation.
 */
export async function warpToFile(
    source: WarpSource,
    corners: Point[],
    fileName: string,
    quality = 0.92
): Promise<{ file: File; dataUrl: string }> {

    const canvas = limitCanvasSize(
        warpToCanvas(source, corners),
        MAX_OUTPUT_EDGE
    );

    let blob = await encode(canvas, quality);

    const file = new File([blob], fileName, {
        type: "image/jpeg"
    });

    const dataUrl = canvas.toDataURL("image/jpeg", quality);

    return {
        file,
        dataUrl
    };

}
