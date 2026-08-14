import type { PassportGuide } from "./passportGuide";
import { guideToVideo } from "./videoMapping";

export interface CaptureResult {

    blob: Blob;

    file: File;

    dataUrl: string;

    width: number;

    height: number;

}


export async function capturePassport(

    video: HTMLVideoElement,

    guide: PassportGuide,

    quality = 0.95

): Promise<CaptureResult> {

    if (

        !video.videoWidth ||

        !video.videoHeight

    ) {

        throw new Error(

            "Video is not ready."

        );

    }

    const crop = guideToVideo(
        guide,
        video
    );

    const padding = Math.round(
        Math.min(
            crop.width,
            crop.height
        ) * 0.03
    );

    const sx = Math.max(
        0,
        crop.x - padding
    );

    const sy = Math.max(
        0,
        crop.y - padding
    );

    const sw = Math.min(
        video.videoWidth - sx,
        crop.width + padding * 2
    );

    const sh = Math.min(
        video.videoHeight - sy,
        crop.height + padding * 2
    );

    const scale = 2;

    const canvas = document.createElement("canvas");

    canvas.width = Math.round(sw * scale);
    canvas.height = Math.round(sh * scale);

    const ctx = canvas.getContext("2d");

    if (!ctx) {

        throw new Error("Unable to create canvas.");

    }

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";

    ctx.drawImage(
        video,
        sx,
        sy,
        sw,
        sh,
        0,
        0,
        canvas.width,
        canvas.height
    );

    const blob = await new Promise<Blob>(

        (

            resolve,

            reject

        ) => {

            canvas.toBlob(

                image => {

                    if (!image) {

                        reject(

                            new Error(

                                "Unable to create image."

                            )

                        );

                        return;

                    }

                    resolve(

                        image

                    );

                },

                "image/jpeg",

                quality

            );

        }

    );

    const file = new File(

        [blob],

        `passport-${Date.now()}.jpg`,

        {

            type:

                "image/jpeg"

        }

    );

    return {

        blob,

        file,

        dataUrl:

            canvas.toDataURL(

                "image/jpeg",

                quality

            ),

        width:

            canvas.width,

        height:

            canvas.height

    };

}
