import type { PassportGuide } from "./passportGuide";

export function guideToVideo(

    guide: PassportGuide,

    video: HTMLVideoElement

): PassportGuide {

    const vw = video.videoWidth;
    const vh = video.videoHeight;

    const cw = video.clientWidth;
    const ch = video.clientHeight;

    const videoRatio = vw / vh;
    const containerRatio = cw / ch;

    let displayWidth: number;
    let displayHeight: number;
    let offsetX = 0;
    let offsetY = 0;

    if (videoRatio > containerRatio) {

        displayHeight = ch;
        displayWidth = displayHeight * videoRatio;
        offsetX = (displayWidth - cw) / 2;

    } else {

        displayWidth = cw;
        displayHeight = displayWidth / videoRatio;
        offsetY = (displayHeight - ch) / 2;

    }

    const scaleX = vw / displayWidth;
    const scaleY = vh / displayHeight;

    return {

        x: Math.round((guide.x + offsetX) * scaleX),

        y: Math.round((guide.y + offsetY) * scaleY),

        width: Math.round(guide.width * scaleX),

        height: Math.round(guide.height * scaleY)

    };

}
