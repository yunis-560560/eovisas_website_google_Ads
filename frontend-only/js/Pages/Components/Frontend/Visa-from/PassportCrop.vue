<template>

    <Teleport to="body">

        <div v-if="modelValue" class="crop-screen">

            <div class="crop-card">

                <h2 class="crop-title">Adjust Corners</h2>

                <p class="crop-desc">
                    Drag the 4 green circles to align exactly with the corners of your
                    passport {{ side }} page.
                </p>

                <div class="crop-view">

                    <img
                        ref="imageRef"
                        :src="src ?? undefined"
                        class="crop-img"
                        alt="Passport preview"
                        @load="onImageLoad"
                    />

                    <canvas
                        ref="magnifierRef"
                        width="96"
                        height="96"
                        class="crop-magnifier"
                        :class="{ 'crop-magnifier--right': magnifierOnRight }"
                        v-show="activeHandle !== null"
                    ></canvas>

                    <svg
                        ref="svgRef"
                        class="crop-svg"
                        :viewBox="`0 0 ${natural.width} ${natural.height}`"
                        preserveAspectRatio="xMidYMid meet"
                        @pointermove="onPointerMove"
                        @pointerup="onPointerUp"
                        @pointercancel="onPointerUp"
                    >

                        <polygon
                            :points="polygonPoints"
                            fill="rgba(0, 200, 83, 0.15)"
                            stroke="#00C853"
                            :stroke-width="strokeWidth"
                        />

                        <circle
                            v-for="(corner, index) in corners"
                            :key="index"
                            :cx="corner.x"
                            :cy="corner.y"
                            :r="handleRadius"
                            fill="rgba(0, 200, 83, 0.35)"
                            stroke="#ffffff"
                            :stroke-width="strokeWidth"
                            class="crop-handle"
                            @pointerdown="onPointerDown(index, $event)"
                        />

                    </svg>

                </div>

                <p v-if="error" class="crop-error">{{ error }}</p>

                <div class="crop-actions">

                    <Button
                        label="Retake"
                        icon="pi pi-refresh"
                        severity="secondary"
                        outlined
                        :disabled="processing"
                        @click="onRetake"
                    />

                    <Button
                        label="Done"
                        icon="pi pi-check"
                        iconPos="right"
                        severity="contrast"
                        :loading="processing"
                        @click="onConfirm"
                    />

                </div>

            </div>

        </div>

    </Teleport>

</template>

<script setup lang="ts">

import { computed, ref, watch } from "vue";

import { useOpenCV } from "./composables/useOpenCV";

import {
    autoDetectCorners,
    defaultCorners,
    warpToFile,
    type Point,
} from "./utils/perspective";

const props = defineProps<{
    modelValue: boolean;
    src: string | null;
    side: "front" | "back";
    detectedCorners?: Point[];
    detectionWidth: number;
    detectionHeight: number;
}>();

const emit = defineEmits<{
    (e: "update:modelValue", value: boolean): void;
    (e: "confirmed", data: { side: "front" | "back"; file: File; dataUrl: string }): void;
    (e: "retake", side: "front" | "back"): void;
}>();

const { load } = useOpenCV();

const imageRef = ref<HTMLImageElement | null>(null);
const svgRef = ref<SVGSVGElement | null>(null);
const magnifierRef = ref<HTMLCanvasElement | null>(null);

const natural = ref({ width: 1, height: 1 });
const corners = ref<Point[]>([]);
const activeHandle = ref<number | null>(null);
const magnifierOnRight = ref(false);
const processing = ref(false);
const error = ref<string | null>(null);

/*
 * Handles are sized in image units so they stay the same visual
 * size no matter how large the captured photo is.
 */
const handleRadius = computed(
    () => Math.max(natural.value.width, natural.value.height) * 0.028
);

const strokeWidth = computed(
    () => Math.max(natural.value.width, natural.value.height) * 0.006
);

const polygonPoints = computed(
    () => corners.value.map(corner => `${corner.x},${corner.y}`).join(" ")
);

async function onImageLoad() {

    const image = imageRef.value;

    if (!image) return;

    natural.value = {
        width: image.naturalWidth,
        height: image.naturalHeight,
    };

    await load();

    if (props.detectedCorners?.length === 4) {
        if (
            props.detectionWidth > 0 &&
            props.detectionHeight > 0
        ) {
            const scaleX = image.naturalWidth / props.detectionWidth;
            const scaleY = image.naturalHeight / props.detectionHeight;

            corners.value = props.detectedCorners.map(c => ({
                x: c.x * scaleX,
                y: c.y * scaleY
            }));

            return;

        } else {
            // Default corners at image edges
            corners.value = [
                { x: 20, y: 20 },
                { x: image.naturalWidth - 20, y: 20 },
                { x: image.naturalWidth - 20, y: image.naturalHeight - 20 },
                { x: 20, y: image.naturalHeight - 20 }
            ];
        }

    }

    const detected = autoDetectCorners(image);

    if (detected) {

        corners.value = detected;
    } else {

        corners.value = defaultCorners(
            image.naturalWidth,
            image.naturalHeight
        );

    }
}

/*
 * Translate a pointer position into image pixel coordinates.
 */
function toImagePoint(event: PointerEvent): Point {

    const rect = svgRef.value?.getBoundingClientRect();

    if (!rect || !rect.width || !rect.height) {
        return { x: 0, y: 0 };
    }

    const x = ((event.clientX - rect.left) / rect.width) * natural.value.width;
    const y = ((event.clientY - rect.top) / rect.height) * natural.value.height;

    return {
        x: Math.min(Math.max(x, 0), natural.value.width),
        y: Math.min(Math.max(y, 0), natural.value.height),
    };

}

function onPointerDown(index: number, event: PointerEvent) {

    event.preventDefault();

    activeHandle.value = index;

    (event.target as Element).setPointerCapture?.(event.pointerId);

    drawMagnifier(corners.value[index], event);

}

function onPointerMove(event: PointerEvent) {

    if (activeHandle.value === null) {
        return;
    }

    event.preventDefault();

    const point = toImagePoint(event);

    corners.value[activeHandle.value] = point;

    drawMagnifier(point, event);

}

function onPointerUp() {
    activeHandle.value = null;
}

/*
 * Zoomed view around the corner being dragged, so the finger
 * does not hide the exact spot being aimed at.
 */
function drawMagnifier(point: Point, event: PointerEvent) {

    const canvas = magnifierRef.value;
    const image = imageRef.value;

    if (!canvas || !image) {
        return;
    }

    const context = canvas.getContext("2d");

    if (!context) {
        return;
    }

    const zoom = 3;
    const size = canvas.width;
    const half = size / (2 * zoom);

    context.clearRect(0, 0, size, size);

    context.drawImage(
        image,
        point.x - half,
        point.y - half,
        half * 2,
        half * 2,
        0,
        0,
        size,
        size
    );

    context.strokeStyle = "#00C853";
    context.lineWidth = 2;

    context.beginPath();
    context.moveTo(size / 2, 0);
    context.lineTo(size / 2, size);
    context.moveTo(0, size / 2);
    context.lineTo(size, size / 2);
    context.stroke();

    // Keep the magnifier away from the finger
    const rect = svgRef.value?.getBoundingClientRect();

    if (rect) {
        magnifierOnRight.value = event.clientX - rect.left < rect.width / 2;
    }

}

async function onConfirm() {

    const image = imageRef.value;

    if (!image || corners.value.length !== 4) {
        return;
    }

    processing.value = true;
    error.value = null;

    try {

        await load();

        const image = imageRef.value!;

        const originalCanvas = document.createElement("canvas");
        originalCanvas.width = image.naturalWidth;
        originalCanvas.height = image.naturalHeight;

        const ctx = originalCanvas.getContext("2d")!;
        ctx.drawImage(
            image,
            0,
            0,
            image.naturalWidth,
            image.naturalHeight,
            0,
            0,
            image.naturalWidth,
            image.naturalHeight
        );

        const result = await warpToFile(
            originalCanvas,
            corners.value,
            `passport-${props.side}-${Date.now()}.jpg`
        );

        emit("confirmed", {
            side: props.side,
            file: result.file,
            dataUrl: result.dataUrl,
        });

        emit("update:modelValue", false);

    } catch (e) {

        console.error("Passport crop failed:", e);

        error.value = "Could not crop this image. Please retake it.";

    } finally {

        processing.value = false;

    }

}

function onRetake() {

    emit("update:modelValue", false);

    emit("retake", props.side);

}

/*
 * Reset per-image state whenever a new photo comes in.
 */
watch(
    () => [props.modelValue, props.src],
    () => {
        activeHandle.value = null;
        processing.value = false;
        error.value = null;
    }
);

</script>

<style scoped>

.crop-screen {
    position: fixed;
    inset: 0;
    z-index: 99999;
    background: #0f172a;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 16px;
    overflow-y: auto;
}

.crop-card {
    width: 100%;
    max-width: 560px;
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.crop-title {
    color: #ffffff;
    font-size: 20px;
    font-weight: 700;
    margin: 0;
}

.crop-desc {
    color: #94a3b8;
    font-size: 13px;
    margin: 0;
}

.crop-view {
    position: relative;
    display: inline-block;
    line-height: 0;
    align-self: center;
    max-width: 100%;
    touch-action: none;
}

.crop-img {
    display: block;
    max-width: 100%;
    max-height: 60vh;
    width: auto;
    height: auto;
    border-radius: 8px;
}

.crop-svg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    touch-action: none;
}

.crop-handle {
    cursor: grab;
}

.crop-magnifier {
    position: absolute;
    top: 8px;
    left: 8px;
    z-index: 5;
    border: 2px solid #00c853;
    border-radius: 50%;
    background: #0f172a;
    pointer-events: none;
}

.crop-magnifier--right {
    left: auto;
    right: 8px;
}

.crop-error {
    color: #f87171;
    font-size: 13px;
    margin: 0;
}

.crop-actions {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    margin-top: 4px;
}

</style>
