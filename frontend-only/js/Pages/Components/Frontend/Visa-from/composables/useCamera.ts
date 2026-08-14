import { ref, nextTick } from "vue";

export function useCamera() {

    const video = ref<HTMLVideoElement | null>(null);

    const stream = ref<MediaStream | null>(null);

    const isRunning = ref(false);

    const error = ref("");

    const currentFacing = ref<"environment" | "user">("environment");

    async function startCamera() {

        try {

            stopCamera();

            error.value = "";

            stream.value = await navigator.mediaDevices.getUserMedia({

                video: {

                    facingMode: {

                        ideal: currentFacing.value

                    },

                    width: {

                        ideal: 1920

                    },

                    height: {

                        ideal: 1080

                    }

                },

                audio: false

            });

            await nextTick();

            if (!video.value) {

                throw new Error("Video element not found.");

            }

            video.value.srcObject = stream.value;

            await new Promise<void>((resolve) => {

                video.value!.onloadedmetadata = () => resolve();

            });

            await video.value.play();

            isRunning.value = true;

        }

        catch (e: any) {

            console.error(e);

            error.value = e.message ?? "Unable to access camera.";

            isRunning.value = false;

        }

    }

    function stopCamera() {

        if (stream.value) {

            stream.value.getTracks().forEach(track => track.stop());

        }

        if (video.value) {

            video.value.pause();

            video.value.srcObject = null;

        }

        stream.value = null;

        isRunning.value = false;

    }

    async function switchCamera() {

        currentFacing.value =

            currentFacing.value === "environment"

                ? "user"

                : "environment";

        await startCamera();

    }

    async function restartCamera() {

        stopCamera();

        await startCamera();

    }

    return {

        video,

        stream,

        isRunning,

        error,

        currentFacing,

        startCamera,

        stopCamera,

        switchCamera,

        restartCamera

    };

}
