import { ref } from "vue";

declare global {
    interface Window {
        cv: any;
    }
}

export function useOpenCV() {

    const ready = ref(false);
    const loading = ref(false);

    async function load() {

        if (ready.value) return;

        if (loading.value) {
            return waitUntilReady();
        }

        loading.value = true;

        return new Promise<void>((resolve, reject) => {

            // Already initialized
            if (window.cv?.Mat) {
                ready.value = true;
                loading.value = false;
                resolve();
                return;
            }

            const finish = () => {
                ready.value = true;
                loading.value = false;
                resolve();
            };

            const initRuntime = () => {

                if (window.cv?.Mat) {
                    finish();
                    return;
                }

                if (window.cv) {
                    window.cv.onRuntimeInitialized = () => {
                        finish();
                    };
                } else {
                    reject(new Error("OpenCV not available"));
                }

            };

            const existing = document.getElementById("opencv-script");

            if (existing) {
                initRuntime();
                return;
            }

            const script = document.createElement("script");

            script.id = "opencv-script";
            script.src = "/js/opencv.js";
            script.async = true;

            script.onload = initRuntime;

            script.onerror = () => {
                loading.value = false;
                reject(new Error("Failed to load opencv.js"));
            };

            document.body.appendChild(script);

        });

    }

    function waitUntilReady() {

        return new Promise<void>((resolve) => {

            const timer = setInterval(() => {

                if (ready.value) {
                    clearInterval(timer);
                    resolve();
                }

            }, 50);

        });

    }

    return {
        ready,
        load
    };

}
