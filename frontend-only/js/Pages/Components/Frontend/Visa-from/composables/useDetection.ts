import type { Ref } from "vue";
import type { PassportGuide } from "../utils/passportGuide";
import { validateImage } from "../utils/imageValidator";
import { guideToVideo } from "../utils/videoMapping";
import type { Point } from "../utils/perspective";

declare global {

    interface Window {

        cv: any;

    }

}

interface DetectionOptions {

    video: Ref<HTMLVideoElement | null>;

    processingCanvas: Ref<HTMLCanvasElement | null>;

    guide: Ref<PassportGuide>;

    status: Ref<string>;

    valid: Ref<boolean>;

    onCapture: (data: {
        corners?: Point[];
    }) => Promise<void>;

    debug?: (title: string, value?: any) => void;

}

export function useDetection(

    options: DetectionOptions

) {

    let animationId = 0;

    let capturing = false;

    let stableFrames = 0;

    const REQUIRED_STABLE_FRAMES = 5;

    function start() {

        stop();

        capturing = false;

        stableFrames = 0;

        options.valid.value = false;

        options.status.value =

            "Searching for passport...";

        detectLoop();

    }

    function stop() {

        if (animationId) {
            cancelAnimationFrame(animationId);
        }

        animationId = 0;
        capturing = false;
        stableFrames = 0;
        options.valid.value = false;

        options.debug?.("Passport", "");
        options.debug?.("Capture", "");

    }

        function detectLoop() {

        if (capturing) {

            return;

        }

        detectPassport();

        animationId = requestAnimationFrame(

            detectLoop

        );

    }

    function detectPassport() {

        if (!window.cv) {
            options.debug?.("OpenCV", "Not loaded");
            return;
        }

        const video = options.video.value;
        const canvas = options.processingCanvas.value;

        if (!video || !canvas) {
            options.debug?.("Video/Canvas", "Missing");
            return;
        }

        if (
            video.videoWidth === 0 ||
            video.videoHeight === 0
        ) {
            options.debug?.("Video", "Not ready");
            return;
        }

        const guide = options.guide.value;

        const ctx = canvas.getContext("2d");

        if (!ctx) {
            options.debug?.("Canvas", "2D context unavailable");
            return;
        }

        /*
         * Processing canvas size.
         */

        canvas.width = guide.width;

        canvas.height = guide.height;

        ctx.clearRect(

            0,

            0,

            canvas.width,

            canvas.height

        );

        ctx.imageSmoothingEnabled = true;

        ctx.imageSmoothingQuality = "high";

        /*
         * Copy ONLY the passport
         * guide area.
         */

        const crop = guideToVideo(
            options.guide.value,
            video
        );

        options.debug?.("Crop", crop);

        if (crop.width <= 0 || crop.height <= 0) {
            options.status.value = "Invalid crop";
            return;
        }

        canvas.width = crop.width;
        canvas.height = crop.height;

        ctx.drawImage(
            video,
            crop.x,
            crop.y,
            crop.width,
            crop.height,
            0,
            0,
            crop.width,
            crop.height
        );

        const pixel = ctx.getImageData(
            Math.floor(canvas.width / 2),
            Math.floor(canvas.height / 2),
            1,
            1
        ).data;

        options.debug?.("Center Pixel", [
            pixel[0],
            pixel[1],
            pixel[2]
        ]);

        const cv = window.cv;
        let src: any;
        let validation: ReturnType<typeof validateImage> | null = null;

        try {

            src = cv.imread(canvas);

            options.debug?.("Canvas", {
                width: canvas.width,
                height: canvas.height
            });

            validation = validateImage(src);

            options.debug?.("Video", {
                width: video.videoWidth,
                height: video.videoHeight
            });

            options.debug?.("Validation", validation);

            if (!validation.valid) {

                stableFrames = 0;

                options.valid.value = false;

                options.status.value = validation.message;

                options.debug?.("Passport", "Not detected");

                options.debug?.("Capture", "");

                return;
            }

        } catch (e: any) {

            console.error("OpenCV Exception:", e);

            options.debug?.("Exception", {
                message: e?.message,
                code: e?.code,
                stack: e?.stack,
                raw: String(e)
            });

            options.status.value = "Detection error";

            return;

        } finally {

            src?.delete();

        }

        /*
         * Passport is valid.
         */

        options.valid.value = true;

        options.debug?.("Passport", `Detected (${stableFrames}/${REQUIRED_STABLE_FRAMES})`);

        stableFrames++;

        const remaining = Math.max(

            0,

            REQUIRED_STABLE_FRAMES -

            stableFrames

        );

        options.status.value =

            remaining > 0

                ? `Hold steady ${remaining}`

                : "Capturing...";

                /*
         * Wait until the passport
         * stays stable for enough
         * consecutive frames.
         */

        if (

            stableFrames <

            REQUIRED_STABLE_FRAMES

        ) {

            return;

        }

        /*
         * Prevent multiple captures.
         */

        if (capturing) {

            return;

        }

        capturing = true;

        /*
         * Stop detection loop.
         */

        if (animationId) {

            cancelAnimationFrame(

                animationId

            );

        }

        animationId = 0;

        /*
         * Reset counters.
         */

        stableFrames = 0;

        /*
         * Update status.
         */

        options.onCapture({
            corners: validation?.corners
        });

    }

    return {

        start,

        stop

    };

}
