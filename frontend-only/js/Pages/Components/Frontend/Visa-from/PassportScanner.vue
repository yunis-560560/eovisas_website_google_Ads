<template>

    <Teleport to="body">

        <div
            v-if="modelValue"
            ref="scanner"
            class="scanner"
        >

            <!-- Camera -->

            <video
                ref="video"
                autoplay
                playsinline
                muted
                class="camera"
            ></video>

            <!-- Fixed Passport Guide -->

            <PassportFrame
                :guide="guide"
                :valid="guideValid"
            />

            <!-- Status -->

            <PassportStatus :message="status" />

            <!-- Hidden Processing Canvas -->

            <canvas
                ref="processingCanvas"
                class="hidden"
            ></canvas>

            <!-- Close -->

            <button
                class="close"
                @click="close"
            >
                ✕

            </button>

            <button
                class="capture"
                :disabled="capturing"
                @click="capture()"
            >
                {{ capturing ? 'Capturing...' : 'Capture' }}
            </button>

            <!-- <div class="debug-panel">

                <div
                    v-for="(value,key) in debug"
                    :key="String(key)"
                >
                    <strong>{{ key }}</strong>: {{ value }}
                </div>

            </div> -->

        </div>

    </Teleport>

</template>

<script setup lang="ts">

import type { PassportGuide } from "./utils/passportGuide";
import { computed, ref, watch, onMounted, onUnmounted } from "vue";

import PassportFrame from "./PassportFrame.vue";
import PassportStatus from "./PassportStatus.vue";

import type { Point } from "./utils/perspective";

const scanner = ref<HTMLElement | null>(null);

import {

    useCamera

} from "./composables/useCamera";

import {

    useDetection

} from "./composables/useDetection";

import {

    useOpenCV

} from "./composables/useOpenCV";


import {

    capturePassport

} from "./utils/capturePassport";

/*
|--------------------------------------------------------------------------
| Props / Emits
|--------------------------------------------------------------------------
*/

const props = defineProps<{

    modelValue: boolean;

    scanType: "front" | "back";

}>();

const emit = defineEmits<{

    (e:"update:modelValue", value:boolean):void;

    (e:"captured", data:any):void;

}>();

/*
 * Bumped on viewport resize / rotation so the
 * guide rectangle is recomputed and stays in
 * sync with what the user sees.
 */

const viewportTick = ref(0);

const debug = ref<Record<string, any>>({});

function clearDebug() {
    debug.value = {};
}

function onViewportResize() {

    viewportTick.value++;

}

const guide = computed<PassportGuide>(() => {

    void viewportTick.value;

    const rect =
        scanner.value?.getBoundingClientRect();

    if (!rect) {

        return {
            x: 0,
            y: 0,
            width: 0,
            height: 0
        };

    }

    const padding = 24;

    const width = Math.min(
        rect.width - padding * 2,
        560
    );

    const height = width / (125 / 88);

    return {

        x: rect.left + (rect.width - width) / 2,

        y: rect.top + (rect.height - height) / 2,

        width,

        height

    };

});

const guideValid = ref(false);

const processingCanvas = ref<HTMLCanvasElement | null>(null);

const status = ref("Initializing camera...");

const capturing = ref(false);

/*
|--------------------------------------------------------------------------
| Camera
|--------------------------------------------------------------------------
*/

const {

    video,

    startCamera,

    stopCamera

} = useCamera();

/*
|--------------------------------------------------------------------------
| OpenCV
|--------------------------------------------------------------------------
*/

const {

    load

} = useOpenCV();

/*
|--------------------------------------------------------------------------
| OCR
|--------------------------------------------------------------------------
*/


/*
|--------------------------------------------------------------------------
| Detection
|--------------------------------------------------------------------------
*/


function dbg(title: string, value?: any) {

    debug.value[title] =
        typeof value === "string"
            ? value
            : JSON.stringify(value, null, 2);

}

const detection = useDetection({

    video,

    processingCanvas,

    guide,

    status,

    valid: guideValid,

    onCapture: capture,

    debug: dbg

});

/*
|--------------------------------------------------------------------------
| Close Scanner
|--------------------------------------------------------------------------
*/

function close() {

    detection.stop();

    stopCamera();

    guideValid.value = false;

    capturing.value = false;

    status.value = "Initializing camera...";

    emit(

        "update:modelValue",

        false

    );

}

/*
|--------------------------------------------------------------------------
| Auto Capture
|--------------------------------------------------------------------------
*/

async function capture(data?: {
    corners?: Point[];
}) {
    dbg("Capture Corners", data?.corners);
    if (capturing.value) {

        return;

    }

    capturing.value = true;

    try {

        if (!video.value) {

            return;

        }
        
        status.value =

            "Capturing passport...";

        const result =

            await capturePassport(

                video.value,
                guide.value

            );

        const detectionWidth = processingCanvas.value?.width ?? 0;
        const detectionHeight = processingCanvas.value?.height ?? 0;

        detection.stop();

        stopCamera();

        emit("captured", {
            side: props.scanType,
            file: result.file,
            corners: data?.corners,
            detectionWidth,
            detectionHeight
        });

        close();

    } catch (e) {

        console.error("Passport capture failed:", e);

        status.value =
            "Capture failed. Hold steady and try again.";

        /*
         * Camera is still running here —
         * restart detection so the user
         * can retry without reopening.
         */
        clearDebug();
        detection.start();

    } finally {

        capturing.value = false;

    }

}

watch(

    () => props.modelValue,

    async (opened) => {

        if (!opened) {

            detection.stop();

            stopCamera();

            guideValid.value = false;

            status.value =

                "Initializing camera...";

            return;

        }

        /*
         * Reset scanner.
         */

        guideValid.value = false;

        capturing.value = false;

        /*
         * Load OpenCV.
         */

        status.value =

            "Loading camera...";

        await load();

        /*
         * Start camera.
         */

        await startCamera();

        /*
         * Wait until the video
         * metadata is available.
         */

        while (

            !video.value?.videoWidth

        ) {

            await new Promise(

                resolve =>

                    requestAnimationFrame(resolve)

            );

        }

        status.value =

            "Searching for passport...";

        clearDebug();
        detection.start();

    },

    {

        immediate: true

    }

);

/*
|--------------------------------------------------------------------------
| Viewport / Cleanup
|--------------------------------------------------------------------------
*/

onMounted(() => {

    window.addEventListener(
        "resize",
        onViewportResize
    );

    window.visualViewport?.addEventListener(
        "resize",
        onViewportResize
    );

});

onUnmounted(() => {

    window.removeEventListener(
        "resize",
        onViewportResize
    );

    window.visualViewport?.removeEventListener(
        "resize",
        onViewportResize
    );

    detection.stop();

    stopCamera();

});

/*
|--------------------------------------------------------------------------
| Expose
|--------------------------------------------------------------------------
*/

defineExpose({

    close

});

</script>

<style scoped>

.scanner{

    position:fixed;

    inset:0;

    background:#000;

    overflow:hidden;

    z-index:99999;

}

.camera{

    position:absolute;

    inset:0;

    width:100%;

    height:100%;

    object-fit:cover;

    z-index:1;

}

.close{

    position:fixed;

    top:20px;

    right:20px;

    width:56px;

    height:56px;

    border:none;

    border-radius:50%;

    background:#ef4444;

    color:#fff;

    font-size:28px;

    cursor:pointer;

    z-index:100;

}

.hidden{

    display:none;

}

.debug-panel{

    position:absolute;

    left:0;

    right:0;

    bottom:0;

    max-height:220px;

    overflow:auto;

    background:rgba(0,0,0,.85);

    color:#00ff66;

    font-size:12px;

    font-family:monospace;

    padding:10px;

    z-index:999999;

}

.capture {
    position: fixed;
    bottom: 90px;
    left: 50%;
    transform: translateX(-50%);
    width: 82px;
    height: 82px;

    border-radius: 50%;
    background: white;
    border: 8px solid rgba(255,255,255,.4);
    box-shadow: 0 4px 16px rgba(0,0,0,.35);

    z-index: 999999;
}

.capture::after {
    content: "";
    display: block;
    width: 56px;
    height: 56px;
    margin: auto;
    margin-top: 5px;
    border-radius: 50%;
    background: white;
}

</style>
