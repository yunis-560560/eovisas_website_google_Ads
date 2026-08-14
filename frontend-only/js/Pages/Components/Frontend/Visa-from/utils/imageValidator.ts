import { calculateBlur } from "./imageQuality";
import { brightness } from "./imageBrightness";
import type { Point } from "./perspective";
import { orderCorners } from "./perspective";

declare const cv: any;

export interface ValidationResult {
    valid: boolean;
    message: string;
    corners?: Point[];
}

export function validateImage(src: any): ValidationResult {

    const blurScore = calculateBlur(src);

    if (blurScore < 50) {
        return {
            valid: false,
            message: "Image is blurry: " + blurScore
        };
    }

    const light = brightness(src);

    if (light < 35) {
        return {
            valid: false,
            message: "Too dark: " + light
        };
    }

    if (light > 235) {
        return {
            valid: false,
            message: "Too bright: " + light
        };
    }

    let gray: any;
    let threshold: any;

    try {

        gray = new cv.Mat();
        threshold = new cv.Mat();

        cv.cvtColor(src, gray, cv.COLOR_RGBA2GRAY);

        cv.threshold(
            gray,
            threshold,
            245,
            255,
            cv.THRESH_BINARY
        );

        const whitePixels =
            cv.countNonZero(threshold);

        if (whitePixels > 90000) {
            return {
                valid: false,
                message: "Remove glare: " + whitePixels
            };
        }

    } finally {

        gray?.delete();
        threshold?.delete();

    }

    return detectPassport(src);
}

function detectPassport(src: any): ValidationResult {

    const gray = new cv.Mat();
    const blurred = new cv.Mat();
    const edges = new cv.Mat();
    const contours = new cv.MatVector();
    const hierarchy = new cv.Mat();

    cv.cvtColor(
        src,
        gray,
        cv.COLOR_RGBA2GRAY
    );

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
        150
    );

    cv.findContours(
        edges,
        contours,
        hierarchy,
        cv.RETR_LIST,
        cv.CHAIN_APPROX_SIMPLE
    );

    const passportRatio = 125 / 88;

    let bestRect: any = null;
    let bestArea = 0;
    let bestCorners: Point[] | undefined;

    for (let i = 0; i < contours.size(); i++) {

        const contour = contours.get(i);

        const area = cv.contourArea(contour);

        if (area <= 0) {
            contour.delete();
            continue;
        }

        const areaRatio =
            area / (src.cols * src.rows);

        if (areaRatio < 0.12) {
            contour.delete();
            continue;
        }

        const perimeter =
            cv.arcLength(contour, true);

        const approx = new cv.Mat();

        cv.approxPolyDP(
            contour,
            approx,
            perimeter * 0.02,
            true
        );

        if (
            approx.rows === 4 &&
            cv.isContourConvex(approx)
        ) {

            const rect =
                cv.boundingRect(approx);

            const corners: Point[] = [];

            for (let p = 0; p < 4; p++) {

                corners.push({
                    x: approx.data32S[p * 2],
                    y: approx.data32S[p * 2 + 1]
                });

            }

            const ratio =
                rect.width / rect.height;

            if (
                Math.abs(
                    ratio - passportRatio
                ) <= 0.22 &&
                area > bestArea
            ) {

                bestArea = area;
                bestRect = rect;
                bestCorners = orderCorners(corners);

            }

        }

        approx.delete();
        contour.delete();

    }

    gray.delete();
    blurred.delete();
    edges.delete();
    contours.delete();
    hierarchy.delete();

    if (!bestRect) {

        return {
            valid: false,
            message: "Place passport inside frame"
        };

    }

    const margin = 12;

    if (
        bestRect.x < margin ||
        bestRect.y < margin ||
        bestRect.x + bestRect.width > src.cols - margin ||
        bestRect.y + bestRect.height > src.rows - margin
    ) {

        return {
            valid: false,
            message: "Fit passport inside frame"
        };

    }

    const coverage =
        (bestRect.width * bestRect.height) /
        (src.cols * src.rows);

    if (coverage < 0.60) {

        return {
            valid: false,
            message: "Move passport closer"
        };

    }

    if (coverage > 0.92) {

        return {
            valid: false,
            message: "Move passport farther"
        };

    }

    return {
        valid: true,
        message: "",
        corners: bestCorners
    };

}
