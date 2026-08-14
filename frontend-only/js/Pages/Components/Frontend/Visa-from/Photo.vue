<template>
    <!-- Upload image screen -->
    <div class="flex flex-col items-center flex-grow px-4 text-center" v-if="!previewUrl && !checking">
        <div class="mb-4 text-base sm:text-lg font-semibold underline">Sample photo</div>
        <div v-if="!cameraOpen" class="relative w-96 h-64 sm:w-120 sm:h-80 lg:w-[630px] lg:h-[420px] overflow-hidden">
            <img :src="'https://eovisas.com/public-assets/images/profile.jpeg'" alt="Image" id="profile-img"
                class="object-cover w-full h-full" />
            <div class="absolute top-[30%] left-0 w-full h-0.5 bg-white"></div>
            <div class="absolute top-[50%] left-0 w-full h-0.5 bg-white"></div>
            <div class="absolute left-[40%] bottom-0 h-1/2 w-0.5 bg-white"></div>
            <div class="absolute right-[40%] bottom-0 h-1/2 w-0.5 bg-white"></div>
        </div>

        <Button v-if="!cameraOpen"
            label="Scan Face"
            icon="pi pi-camera"
            iconPos="right"
            severity="contrast"
            class="w-full sm:w-auto"
            @click="startCamera"
        />

        <div v-if="cameraOpen" class="mt-5">
            <div class="relative mx-auto w-full max-w-md">
                <video
                    ref="videoRef"
                    autoplay
                    muted
                    playsinline
                    class="w-full max-w-md h-[420px] object-cover"
                ></video>

                <!-- Face Guide Frame -->
                <div
                    class="absolute left-1/2 top-1/2
                    -translate-x-1/2 -translate-y-1/2
                    pointer-events-none"
                >
                    <svg width="320" height="360" viewBox="0 0 320 360">
                        <!-- Head Oval -->
                        <ellipse
                            cx="160"
                            cy="140"
                            rx="75"
                            ry="105"
                            :stroke="
                                scanStatus === 'success'
                                    ? '#22c55e'
                                    : scanStatus === 'warning'
                                    ? '#eab308'
                                    : '#ef4444'
                            "
                            stroke-width="5"
                            fill="none"
                        />

                        <!-- Shoulder Shape -->
                        <path
                            d="M30 300
                            C70 300, 95 280, 110 240
                            M290 300
                            C250 300, 225 280, 210 240"
                            :stroke="
                                scanStatus === 'success'
                                    ? '#22c55e'
                                    : scanStatus === 'warning'
                                    ? '#eab308'
                                    : '#ef4444'
                            "
                            stroke-width="5"
                            fill="none"
                            stroke-linecap="round"
                        />
                    </svg>
                </div>

            </div>

            <div
                class="mt-3 text-sm font-medium text-center"
                :class="{
                    'text-red-500': scanStatus === 'error',
                    'text-yellow-500': scanStatus === 'warning',
                    'text-green-600': scanStatus === 'success'
                }"
            >
                {{ scanMessage }}
                <div class="text-xs text-gray-500 mt-1">
                    Valid Frames: {{ validFrames }}
                </div>

                <!-- Instructions -->
                <div class="mt-4 text-xs text-gray-600 text-left bg-gray-50 p-3 rounded-lg">
                    <p>✓ Look straight at the camera</p>
                    <p>✓ Use a plain wall background</p>
                    <p>✓ Ensure good lighting on your face</p>
                    <p>✓ Keep only one face in the frame</p>
                    <p>✓ Hold still while scanning</p>
                    <p>✓ Remove spectacles / sunglasses</p>
                </div>
            </div>

            <div class="mt-4 flex gap-2 justify-center">

                <Button
                    label="Switch Camera"
                    icon="pi pi-refresh"
                    severity="info"
                    @click="switchCamera"
                />

                <Button
                    label="Close"
                    icon="pi pi-times"
                    severity="secondary"
                    @click="stopCamera"
                />

            </div>
        </div>

        <!-- Upload Button -->
        <div class="mt-5 w-full flex justify-center" v-if="!cameraOpen">
            <input type="file" ref="fileInput" class="hidden" accept="image/*" @change="handleImageUpload($event)" />
            <Button label="Upload Photo" icon="pi pi-upload" iconPos="right" severity="contrast"
                class="w-full sm:w-auto" :disabled="checking" @click="() => triggerInput(fileInput)" />
        </div>
    </div>

    <!-- Skeleton Loader (Full Screen Center) -->
    <div class="flex flex-col items-center justify-center flex-grow px-4 text-center" v-if="checking">
        <Skeleton shape="circle" size="10rem" class="mb-4" />
        <p class="mt-4 text-sm text-gray-500">Validating your image...</p>
    </div>

    <!-- Photo accepted -->
    <div class="flex flex-col items-center flex-grow py-8 px-4 text-center" v-if="result === 'clear' && previewUrl">
        <img :src="previewUrl" alt="Profile" class="w-32 h-32 sm:w-48 sm:h-48 rounded-2xl object-cover mb-6"
            id="previewimage" />
        <div class="flex flex-col items-center space-y-3 w-full">
            <Button label="Continue" icon="pi pi-check" iconPos="right" severity="contrast" class="w-full sm:w-auto"
                @click="NextStep('passport')" />
            <Button label="Try Again" icon="pi pi-refresh" iconPos="left" severity="contrast" variant="outlined"
                class="w-full sm:w-auto" @click="onTryAgain" />
        </div>
    </div>

    <!-- Blurry / Fail / Multiple Faces -->
    <div class="flex flex-col items-center flex-grow px-4 text-center"
        v-if="['blurry', 'small-face', 'no-face', 'multiple-faces', 'error'].includes(result)">
        <div class="bg-white p-4 sm:p-6 rounded-lg flex flex-col items-center w-full sm:w-auto">
            <img src="https://eovisas.com/public-assets/images/try-again.png" alt="Aww Snap Illustration"
                class="mx-auto mb-4 sm:mb-6 w-20 h-20 sm:w-24 sm:h-24" />
            <h2 class="text-xl sm:text-2xl font-semibold text-black mb-2">Aww snap!</h2>
            <p class="text-gray-400 mb-6 text-sm sm:text-base">
                This photo won't work. Try uploading a clearer image of your face.
            </p>
            <Button label="Try again" class="w-full sm:w-auto" @click="onTryAgain" severity="contrast" />
        </div>
    </div>
</template>
<script setup lang="ts">
import { useToast } from 'primevue/usetoast';
import { ref, onMounted, watch, nextTick, computed } from 'vue';
import { inject } from 'vue';
import * as faceapi from 'face-api.js';

const triggerInput = inject('triggerInput') as ((payload: HTMLInputElement | null) => void) | Function;
const imagevalidation = inject('imagevalidation') as ((payload: File | null) => Promise<boolean>) | Function;
const NextStep = inject('NextStep') as ((key: string) => void);


const fileInput = ref<HTMLInputElement | null>(null);
const previewUrl = ref<string | null>(null);
const result = ref<string | null>(null);
const checking = ref<boolean>(false);
const toast = useToast();


defineExpose({ previewUrl });
const onTryAgain = () => {
    checking.value = false;
    result.value = null;
    previewUrl.value = null;
    fileInput.value = null;
    localStorage.removeItem('userPhoto');
};

const handleImageUpload = async (event: Event): Promise<void> => {
    const target = event.target as HTMLInputElement;
    const file = target.files?.[0];

    // ---- No File Selected ----
    if (!file) {
        toast.add({
            severity: 'error',
            summary: 'No File Selected',
            detail: 'Please select an image file to upload.',
            life: 3000,
            group: 'br',
        });
        return;
    }

    // ---- File Size Validation ----
    const maxSize = 5 * 1024 * 1024;

    if (file.size > maxSize) {
        toast.add({
            severity: 'error',
            summary: 'File Too Large',
            detail: 'Photo size must be less than 5 MB.',
            life: 3000,
            group: 'br',
        });
        return;
    }

    // ---- Validate File Type ----
    const isValid = await imagevalidation(file);

    if (!isValid) {
        toast.add({
            severity: 'error',
            summary: 'Invalid Image',
            detail: 'Please upload a valid image file.',
            life: 3000,
            group: 'br',
        });
        return;
    }

    checking.value = true;
    result.value = null;

    try {
        const reader = new FileReader();

        reader.onload = async () => {
            const base64String = reader.result as string;

            const img = new Image();

            img.crossOrigin = 'anonymous';
            img.src = base64String;

            img.onload = async () => {

                // ---- Face Detection ----
                const detections = await faceapi.detectAllFaces(
                    img,
                    new faceapi.TinyFaceDetectorOptions({
                        inputSize: 416,
                        scoreThreshold: 0.5
                    })
                );

                // ---- No Face ----
                if (detections.length === 0) {
                    toast.add({
                        severity: 'error',
                        summary: 'No Face Detected',
                        detail: 'Please upload a clear face photo.',
                        life: 3000,
                        group: 'br',
                    });

                    result.value = 'no-face';
                    checking.value = false;
                    localStorage.removeItem('userPhoto');
                    return;
                }

                // ---- Multiple Faces ----
                if (detections.length > 1) {
                    toast.add({
                        severity: 'error',
                        summary: 'Multiple Faces Detected',
                        detail: 'Please upload a photo with only one person.',
                        life: 3000,
                        group: 'br',
                    });

                    result.value = 'multiple-faces';
                    checking.value = false;
                    localStorage.removeItem('userPhoto');
                    return;
                }

                // ---- Single Face ----
                const detection = detections[0];
                const faceBox = detection.box;

                console.log('Face Box:', faceBox);

                console.log({
                    width: faceBox.width,
                    height: faceBox.height,
                    x: faceBox.x,
                    y: faceBox.y
                });

                console.log({
                    faceWidthRatio: faceBox.width / img.width,
                    faceHeightRatio: faceBox.height / img.height
                });

                // ---- Face Size Validation ----
                const faceWidthRatio = faceBox.width / img.width;
                const faceHeightRatio = faceBox.height / img.height;

                const faceCenterX = faceBox.x + faceBox.width / 2;
                const faceCenterY = faceBox.y + faceBox.height / 2;

                const centerOffsetX =
                    Math.abs(faceCenterX - img.width / 2) / img.width;

                const centerOffsetY =
                    Math.abs(faceCenterY - img.height / 2) / img.height;

                // Relaxed passport validation
                const invalidFaceSize =
                    faceWidthRatio < 0.18 ||
                    faceWidthRatio > 0.78 ||
                    faceHeightRatio < 0.22 ||
                    faceHeightRatio > 0.88;

                const invalidFacePosition =
                    centerOffsetX > 0.22 ||
                    centerOffsetY > 0.25;

                if (invalidFaceSize || invalidFacePosition) {
                    toast.add({
                        severity: 'error',
                        summary: 'Invalid Passport Photo',
                        detail: 'Please upload a clearer front-facing photo.',
                        life: 3000,
                        group: 'br',
                    });

                    result.value = 'error';
                    checking.value = false;
                    localStorage.removeItem('userPhoto');
                    return;
                }

                // ---- Canvas ----
                const canvas = document.createElement('canvas');

                canvas.width = img.width;
                canvas.height = img.height;

                const ctx = canvas.getContext('2d')!;

                ctx.drawImage(img, 0, 0);

                // ---- Blur Detection ----
                const imageData = ctx.getImageData(
                    0,
                    0,
                    canvas.width,
                    canvas.height
                );

                const grayscale: number[] = [];

                for (let i = 0; i < imageData.data.length; i += 4) {
                    const gray =
                        0.299 * imageData.data[i] +
                        0.587 * imageData.data[i + 1] +
                        0.114 * imageData.data[i + 2];

                    grayscale.push(gray);
                }

                const mean =
                    grayscale.reduce((a, b) => a + b, 0) /
                    grayscale.length;

                const variance =
                    grayscale.reduce(
                        (a, b) => a + Math.pow(b - mean, 2),
                        0
                    ) / grayscale.length;

                // Relaxed blur threshold
                const blurThreshold = 45;

                if (variance < blurThreshold) {
                    toast.add({
                        severity: 'error',
                        summary: 'Blurry Image',
                        detail: 'Please upload a clearer image.',
                        life: 3000,
                        group: 'br',
                    });

                    result.value = 'blurry';
                    checking.value = false;
                    localStorage.removeItem('userPhoto');
                    return;
                }

                // ---- Relaxed Validation ----
                const edgeData = ctx.getImageData(
                    0,
                    0,
                    canvas.width,
                    canvas.height
                );

                const data = edgeData.data;

                // Reject only extremely dark images
                let darkPixels = 0;

                for (let i = 0; i < data.length; i += 4) {

                    const brightness =
                        (data[i] + data[i + 1] + data[i + 2]) / 3;

                    if (brightness < 35) {
                        darkPixels++;
                    }
                }

                const darkRatio =
                    darkPixels / (canvas.width * canvas.height);

                if (darkRatio > 0.65) {
                    toast.add({
                        severity: 'error',
                        summary: 'Image Too Dark',
                        detail: 'Please upload a brighter image.',
                        life: 3000,
                        group: 'br',
                    });

                    result.value = 'error';
                    checking.value = false;
                    localStorage.removeItem('userPhoto');
                    return;
                }

                // ---- Soft Background Validation ----
                const padding = 20;

                const safeGetImageData = (
                    sx: number,
                    sy: number,
                    sw: number,
                    sh: number
                ) => {

                    sw = Math.max(1, sw);
                    sh = Math.max(1, sh);

                    return ctx.getImageData(sx, sy, sw, sh).data;
                };

                const leftArea = safeGetImageData(
                    0,
                    Math.max(0, faceBox.y),
                    Math.max(10, faceBox.x - padding),
                    faceBox.height
                );

                const rightArea = safeGetImageData(
                    Math.min(
                        canvas.width - 10,
                        faceBox.x + faceBox.width + padding
                    ),
                    Math.max(0, faceBox.y),
                    Math.max(
                        10,
                        canvas.width -
                        (faceBox.x + faceBox.width + padding)
                    ),
                    faceBox.height
                );

                const topArea = safeGetImageData(
                    faceBox.x,
                    0,
                    faceBox.width,
                    Math.max(10, faceBox.y - padding)
                );

                const regions = [leftArea, rightArea, topArea];

                const avgColors = regions.map(data => {

                    let r = 0;
                    let g = 0;
                    let b = 0;

                    const pixels = data.length / 4 || 1;

                    for (let i = 0; i < data.length; i += 4) {
                        r += data[i];
                        g += data[i + 1];
                        b += data[i + 2];
                    }

                    return {
                        r: r / pixels,
                        g: g / pixels,
                        b: b / pixels,
                    };
                });

                const colorDiff = (c1: any, c2: any) =>
                    Math.abs(c1.r - c2.r) +
                    Math.abs(c1.g - c2.g) +
                    Math.abs(c1.b - c2.b);

                const maxDiff = Math.max(
                    colorDiff(avgColors[0], avgColors[1]),
                    colorDiff(avgColors[0], avgColors[2]),
                    colorDiff(avgColors[1], avgColors[2]),
                );

                // Only reject extremely noisy backgrounds
                if (maxDiff > 320) {
                    toast.add({
                        severity: 'warn',
                        summary: 'Background Warning',
                        detail: 'Try using a cleaner background for best results.',
                        life: 3000,
                        group: 'br',
                    });
                    result.value = 'error';
                    checking.value = false;
                    localStorage.removeItem('userPhoto');
                    return;
                }

                // ---- SUCCESS ----
                result.value = 'clear';
                checking.value = false;

                previewUrl.value = base64String;
                localStorage.setItem('userPhoto', base64String);
            };

            img.onerror = () => {
                toast.add({
                    severity: 'error',
                    summary: 'Image Error',
                    detail: 'Unable to process image.',
                    life: 3000,
                    group: 'br',
                });

                result.value = 'error';
                checking.value = false;
                localStorage.removeItem('userPhoto');
            };
        };

        reader.readAsDataURL(file);

    } catch (error) {

        console.error(error);

        toast.add({
            severity: 'error',
            summary: 'Error',
            detail: 'An error occurred while processing the image.',
            life: 3000,
            group: 'br',
        });

        result.value = 'error';
        checking.value = false;
    }
};

const props = defineProps<{
    profileImage?: string | null;
}>();


// Load saved image
onMounted(async () => {
    if (props.profileImage) {
        previewUrl.value = props.profileImage;
        result.value = 'clear';
    }

    await faceapi.nets.tinyFaceDetector.loadFromUri(
        '/face-api.js-models-master/weights/tiny_face_detector'
    );
});

watch(
  () => props.profileImage,
  (val) => {
    if (val && !previewUrl.value) {
      previewUrl.value = val;
      result.value = 'clear';
    }
  },
  { immediate: true }
);

const videoRef = ref<HTMLVideoElement | null>(null);
const cameraOpen = ref(false);
const stream = ref<MediaStream | null>(null);
const cameraFacing = ref<'user' | 'environment'>('user');
const detectionInterval = ref<number | null>(null);
const faceDetected = ref(false);
const scanMessage = ref('Position your face inside the frame');
const scanStatus = ref<'error' | 'warning' | 'success'>('warning');
const autoCapturing = ref(false);
const validFrames = ref(0);
const scanCanvas = document.createElement('canvas');
const scanCtx = scanCanvas.getContext('2d');

const startCamera = async () => {
    try {
        cameraOpen.value = true;

        await nextTick();

        stream.value = await navigator.mediaDevices.getUserMedia({
            video: {
                facingMode: cameraFacing.value,
                width: { ideal: 640 },
                height: { ideal: 480 }
            }
        });

        if (videoRef.value) {
            videoRef.value.srcObject = stream.value;

            videoRef.value.onloadedmetadata = async () => {
                await videoRef.value?.play();
                scanCanvas.width = videoRef.value.videoWidth;
                scanCanvas.height = videoRef.value.videoHeight;

                // Start face detection
                detectionInterval.value = window.setInterval(async () => {
                    if (!cameraOpen.value) {
                        return;
                    }
                    if (!videoRef.value) return;

                    const detections = await faceapi.detectAllFaces(
                        videoRef.value,
                        new faceapi.TinyFaceDetectorOptions({
                            inputSize: 416,
                            scoreThreshold: 0.4
                        })
                    );

                    console.log(
                        'Detections:',
                        detections.length
                    );

                    if (autoCapturing.value) return;

                    // No face
                    if (detections.length === 0) {
                        validFrames.value = 0;
                        faceDetected.value = false;
                        scanStatus.value = 'warning';
                        scanMessage.value = 'Face not detected';
                        return;
                    }

                    // Multiple faces
                    if (detections.length > 1) {
                        validFrames.value = 0;
                        faceDetected.value = false;
                        scanStatus.value = 'error';
                        validFrames.value = 0;
                        scanMessage.value = 'Multiple faces detected';
                        return;
                    }

                    const detection = detections[0];
                    const faceBox = detection.box;

                    const videoWidth = videoRef.value.videoWidth;
                    const videoHeight = videoRef.value.videoHeight;

                    const faceWidthRatio = faceBox.width / videoWidth;
                    const faceHeightRatio = faceBox.height / videoHeight;

                    const faceCenterX = faceBox.x + faceBox.width / 2;
                    const faceCenterY = faceBox.y + faceBox.height / 2;

                    const centerOffsetX =
                        Math.abs(faceCenterX - videoWidth / 2) / videoWidth;

                    const centerOffsetY =
                        Math.abs(faceCenterY - videoHeight / 2) / videoHeight;


                    const ovalCenterX = videoWidth / 2;
                    const ovalCenterY = videoHeight * 0.40;

                    const dx =
                        Math.abs(faceCenterX - ovalCenterX);

                    const dy =
                        Math.abs(faceCenterY - ovalCenterY);

                    if (
                        dx > videoWidth * 0.18 ||
                        dy > videoHeight * 0.18
                    ) {
                        validFrames.value = 0;
                        scanStatus.value = 'warning';
                        scanMessage.value =
                            'Align your face inside the oval';
                        return;
                    }

                    // Too close
                    if (
                        faceWidthRatio > 0.78 ||
                        faceHeightRatio > 0.88
                    ) {
                        faceDetected.value = false;
                        scanStatus.value = 'warning';
                        validFrames.value = 0;
                        scanMessage.value = 'Move slightly back';
                        return;
                    }

                    // Not centered horizontally
                    if (centerOffsetX > 0.22) {
                        faceDetected.value = false;
                        scanStatus.value = 'warning';
                        validFrames.value = 0;
                        scanMessage.value = `Center your face (${Math.round(faceWidthRatio * 100)}%)`;
                        return;
                    }

                    // Not centered vertically
                    if (centerOffsetY > 0.25) {
                        faceDetected.value = false;
                        scanStatus.value = 'warning';
                        validFrames.value = 0;
                        scanMessage.value = 'Look straight at the camera';
                        return;
                    }

                    scanCtx?.drawImage(
                        videoRef.value,
                        0,
                        0
                    );

                    const frame = scanCtx.getImageData(
                        faceBox.x,
                        faceBox.y,
                        faceBox.width,
                        faceBox.height
                    );

                    if (!frame) return;

                    let brightnessSum = 0;
                    let brightPixels = 0;
                    const gray: number[] = [];

                    for (let i = 0; i < frame.data.length; i += 4) {

                        const grayValue =
                            0.299 * frame.data[i] +
                            0.587 * frame.data[i + 1] +
                            0.114 * frame.data[i + 2];

                        brightnessSum += grayValue;

                        gray.push(grayValue);

                        if (grayValue > 240) {
                            brightPixels++;
                        }
                    }

                    const brightness =
                        brightnessSum / gray.length;

                    const overExposureRatio =
                        brightPixels / gray.length;

                    if (brightness < 60) {
                        validFrames.value = 0;
                        scanStatus.value = 'warning';
                        scanMessage.value = 'Improve lighting';
                        return;
                    }

                    if (overExposureRatio > 0.35) {
                        validFrames.value = 0;
                        scanStatus.value = 'warning';
                        scanMessage.value = 'Too much light on face';
                        return;
                    }

                    const mean =
                        gray.reduce((a, b) => a + b, 0) /
                        gray.length;

                    const variance =
                        gray.reduce(
                            (a, b) => a + Math.pow(b - mean, 2),
                            0
                        ) / gray.length;

                    if (variance < 40) {
                        validFrames.value = 0;
                        scanStatus.value = 'warning';
                        scanMessage.value = 'Hold camera steady';
                        return;
                    }

                    const eyeRegion = scanCtx.getImageData(
                        faceBox.x + faceBox.width * 0.2,
                        faceBox.y + faceBox.height * 0.25,
                        faceBox.width * 0.6,
                        faceBox.height * 0.2
                    );

                    let reflections = 0;

                    for (let i = 0; i < eyeRegion.data.length; i += 4) {

                        const brightness =
                            (eyeRegion.data[i] +
                            eyeRegion.data[i + 1] +
                            eyeRegion.data[i + 2]) / 3;

                        if (brightness > 250) {
                            reflections++;
                        }
                    }

                    const totalPixels =
                        eyeRegion.data.length / 4;

                    if (
                        reflections >
                        totalPixels * 0.02
                    ) {
                        validFrames.value = 0;
                        scanStatus.value = 'warning';
                        scanMessage.value =
                            'Remove spectacles';
                        return;
                    }

                    const padding = 20;

                    const safeGetImageData = (
                        sx: number,
                        sy: number,
                        sw: number,
                        sh: number
                    ) => {
                        sw = Math.max(1, sw);
                        sh = Math.max(1, sh);

                        return scanCtx!.getImageData(
                            sx,
                            sy,
                            sw,
                            sh
                        ).data;
                    };

                    // if (validFrames.value === 5) {
                        const leftArea = safeGetImageData(
                            0,
                            Math.max(0, faceBox.y),
                            Math.max(10, faceBox.x - padding),
                            faceBox.height
                        );

                        const rightArea = safeGetImageData(
                            Math.min(
                                videoWidth - 10,
                                faceBox.x + faceBox.width + padding
                            ),
                            Math.max(0, faceBox.y),
                            Math.max(
                                10,
                                videoWidth -
                                (faceBox.x + faceBox.width + padding)
                            ),
                            faceBox.height
                        );

                        const topArea = safeGetImageData(
                            faceBox.x,
                            0,
                            faceBox.width,
                            Math.max(10, faceBox.y - padding)
                        );

                        // Live Background Check
                        const regions = [leftArea, rightArea, topArea];

                        const avgColors = regions.map(data => {

                            let r = 0;
                            let g = 0;
                            let b = 0;

                            const pixels = data.length / 4 || 1;

                            for (let i = 0; i < data.length; i += 4) {
                                r += data[i];
                                g += data[i + 1];
                                b += data[i + 2];
                            }

                            return {
                                r: r / pixels,
                                g: g / pixels,
                                b: b / pixels,
                            };
                        });

                        const colorDiff = (c1, c2) =>
                            Math.abs(c1.r - c2.r) +
                            Math.abs(c1.g - c2.g) +
                            Math.abs(c1.b - c2.b);

                        const maxDiff = Math.max(
                            colorDiff(avgColors[0], avgColors[1]),
                            colorDiff(avgColors[0], avgColors[2]),
                            colorDiff(avgColors[1], avgColors[2]),
                        );
                        if (maxDiff > 320) {
                            validFrames.value = 0;
                            scanStatus.value = 'warning';
                            scanMessage.value = 'Use a plain wall background';
                            return;
                        }
                    
                    // }

                    validFrames.value++;

                    if (validFrames.value < 5) {
                        scanStatus.value = 'success';
                        scanMessage.value = `Hold still... ${validFrames.value}/5`;
                        return;
                    }

                    faceDetected.value = true;

                    scanStatus.value = 'success';
                    scanMessage.value = 'Perfect! Capturing photo...';

                    autoCapturing.value = true;

                    clearInterval(detectionInterval.value!);

                    setTimeout(() => {
                        if (!cameraOpen.value) {
                            return;
                        }
                        capturePhoto();
                    }, 1500);
                }, 500);
            };
        }
    } catch (err) {
        console.error(err);
    }
};

const stopCamera = () => {
    cameraOpen.value = false;

    autoCapturing.value = false;
    faceDetected.value = false;
    validFrames.value = 0;

    scanStatus.value = 'warning';
    scanMessage.value = 'Position your face inside the frame';

    if (detectionInterval.value) {
        clearInterval(detectionInterval.value);
        detectionInterval.value = null;
    }

    stream.value?.getTracks().forEach(track => {
        track.stop();
    });

    stream.value = null;

    if (videoRef.value) {
        videoRef.value.srcObject = null;
    }
};

const switchCamera = async () => {

    try {

        cameraFacing.value =
            cameraFacing.value === 'user'
                ? 'environment'
                : 'user';

        stream.value?.getTracks().forEach(track => {
            track.stop();
        });
        
        stream.value = await navigator.mediaDevices.getUserMedia({
            video: {
                facingMode: cameraFacing.value,
                width: { ideal: 640 },
                height: { ideal: 480 }
            }
        });

        validFrames.value = 0;
        autoCapturing.value = false;
        scanMessage.value =
            'Position your face inside the frame';

        if (videoRef.value) {
            videoRef.value.srcObject = stream.value;
        }

    } catch (err) {
        console.error(err);

        toast.add({
            severity: 'error',
            summary: 'Camera Error',
            detail: 'Unable to switch camera.',
            life: 3000,
            group: 'br',
        });
    }
};

const capturePhoto = async () => {
    if (!videoRef.value) return;

    const canvas = document.createElement('canvas');

    canvas.width = videoRef.value.videoWidth;
    canvas.height = videoRef.value.videoHeight;

    const ctx = canvas.getContext('2d');

    ctx?.drawImage(videoRef.value, 0, 0);

    const imageData = canvas.toDataURL('image/jpeg');

    stopCamera();

    await validateImage(imageData);
};


const validateImage = async (base64String: string) => {
    checking.value = true;
    result.value = null;

    const img = new Image();

    img.crossOrigin = 'anonymous';
    img.src = base64String;

    img.onload = async () => {
        try {

            // FACE DETECTION
            const detections = await faceapi.detectAllFaces(
                img,
                new faceapi.TinyFaceDetectorOptions({
                    inputSize: 416,
                    scoreThreshold: 0.5
                })
            );

            if (detections.length === 0) {
                toast.add({
                    severity: 'error',
                    summary: 'No Face Detected',
                    detail: 'Please upload a clear face photo.',
                    life: 3000,
                    group: 'br',
                });

                result.value = 'no-face';
                checking.value = false;
                localStorage.removeItem('userPhoto');
                return;
            }

            if (detections.length > 1) {
                toast.add({
                    severity: 'error',
                    summary: 'Multiple Faces Detected',
                    detail: 'Please upload a photo with only one person.',
                    life: 3000,
                    group: 'br',
                });
                result.value = 'multiple-faces';
                checking.value = false;
                localStorage.removeItem('userPhoto');
                return;
            }

            const detection = detections[0];
            const faceBox = detection.box;

            // FACE SIZE VALIDATION
            const faceWidthRatio = faceBox.width / img.width;
            const faceHeightRatio = faceBox.height / img.height;

            const faceCenterX = faceBox.x + faceBox.width / 2;
            const faceCenterY = faceBox.y + faceBox.height / 2;

            const centerOffsetX =
                Math.abs(faceCenterX - img.width / 2) / img.width;

            const centerOffsetY =
                Math.abs(faceCenterY - img.height / 2) / img.height;

            const invalidFaceSize =
                faceWidthRatio < 0.18 ||
                faceWidthRatio > 0.78 ||
                faceHeightRatio < 0.22 ||
                faceHeightRatio > 0.88;

            const invalidFacePosition =
                centerOffsetX > 0.22 ||
                centerOffsetY > 0.25;

            if (invalidFaceSize || invalidFacePosition) {
                toast.add({
                    severity: 'error',
                    summary: 'Invalid Passport Photo',
                    detail: 'Please upload a clearer front-facing photo.',
                    life: 3000,
                    group: 'br',
                });
                result.value = 'error';
                checking.value = false;
                localStorage.removeItem('userPhoto');
                return;
            }

            // CANVAS
            const canvas = document.createElement('canvas');

            canvas.width = img.width;
            canvas.height = img.height;

            const ctx = canvas.getContext('2d')!;

            ctx.drawImage(img, 0, 0);

            // BLUR CHECK
            const imageData = ctx.getImageData(
                0,
                0,
                canvas.width,
                canvas.height
            );

            const grayscale: number[] = [];

            for (let i = 0; i < imageData.data.length; i += 4) {
                grayscale.push(
                    0.299 * imageData.data[i] +
                    0.587 * imageData.data[i + 1] +
                    0.114 * imageData.data[i + 2]
                );
            }

            const mean =
                grayscale.reduce((a, b) => a + b, 0) /
                grayscale.length;

            const variance =
                grayscale.reduce(
                    (a, b) => a + Math.pow(b - mean, 2),
                    0
                ) / grayscale.length;

            if (variance < 45) {
                toast.add({
                    severity: 'error',
                    summary: 'Blurry Image',
                    detail: 'Please upload a clearer image.',
                    life: 3000,
                    group: 'br',
                });
                result.value = 'blurry';
                checking.value = false;
                localStorage.removeItem('userPhoto');
                return;
            }

            // DARK IMAGE CHECK
            const data = imageData.data;

            let darkPixels = 0;

            for (let i = 0; i < data.length; i += 4) {
                const brightness =
                    (data[i] + data[i + 1] + data[i + 2]) / 3;

                if (brightness < 35) {
                    darkPixels++;
                }
            }

            const darkRatio =
                darkPixels / (canvas.width * canvas.height);

            if (darkRatio > 0.65) {
                toast.add({
                    severity: 'error',
                    summary: 'Image Too Dark',
                    detail: 'Please upload a brighter image.',
                    life: 3000,
                    group: 'br',
                });
                result.value = 'error';
                checking.value = false;
                localStorage.removeItem('userPhoto');
                return;
            }

            // ---- Soft Background Validation ----
            const padding = 20;

            const safeGetImageData = (
                sx: number,
                sy: number,
                sw: number,
                sh: number
            ) => {
                sw = Math.max(1, sw);
                sh = Math.max(1, sh);

                return ctx.getImageData(sx, sy, sw, sh).data;
            };

            const leftArea = safeGetImageData(
                0,
                Math.max(0, faceBox.y),
                Math.max(10, faceBox.x - padding),
                faceBox.height
            );

            const rightArea = safeGetImageData(
                Math.min(
                    canvas.width - 10,
                    faceBox.x + faceBox.width + padding
                ),
                Math.max(0, faceBox.y),
                Math.max(
                    10,
                    canvas.width -
                    (faceBox.x + faceBox.width + padding)
                ),
                faceBox.height
            );

            const topArea = safeGetImageData(
                faceBox.x,
                0,
                faceBox.width,
                Math.max(10, faceBox.y - padding)
            );

            const regions = [leftArea, rightArea, topArea];

            const avgColors = regions.map(data => {
                let r = 0;
                let g = 0;
                let b = 0;

                const pixels = data.length / 4 || 1;

                for (let i = 0; i < data.length; i += 4) {
                    r += data[i];
                    g += data[i + 1];
                    b += data[i + 2];
                }

                return {
                    r: r / pixels,
                    g: g / pixels,
                    b: b / pixels,
                };
            });

            const colorDiff = (c1: any, c2: any) =>
                Math.abs(c1.r - c2.r) +
                Math.abs(c1.g - c2.g) +
                Math.abs(c1.b - c2.b);

            const maxDiff = Math.max(
                colorDiff(avgColors[0], avgColors[1]),
                colorDiff(avgColors[0], avgColors[2]),
                colorDiff(avgColors[1], avgColors[2]),
            );

            if (maxDiff > 320) {
                toast.add({
                    severity: 'warn',
                    summary: 'Background Warning',
                    detail: 'Try using a cleaner background for best results.',
                    life: 3000,
                    group: 'br',
                });
                result.value = 'error';
                checking.value = false;
                localStorage.removeItem('userPhoto');
                return;
            }

            // SUCCESS
            previewUrl.value = base64String;
            localStorage.setItem('userPhoto', base64String);

            result.value = 'clear';
            checking.value = false;

        } catch (error) {
            console.error(error);

            toast.add({
                severity: 'error',
                summary: 'Error',
                detail: 'An error occurred while processing the image.',
                life: 3000,
                group: 'br',
            });

            result.value = 'error';
            checking.value = false;
            localStorage.removeItem('userPhoto');
        }
    };

    img.onerror = () => {
        toast.add({
            severity: 'error',
            summary: 'Image Error',
            detail: 'Unable to process image.',
            life: 3000,
            group: 'br',
        });

        result.value = 'error';
        checking.value = false;
        localStorage.removeItem('userPhoto');
    };
};

const guideColor = computed(() => {
    if (scanStatus.value === 'success') return '#22c55e';
    if (scanStatus.value === 'error') return '#ef4444';
    return '#facc15';
});
</script>

<style scoped>
button[disabled] {
    opacity: 0.5;
    cursor: not-allowed;
}

.face-overlay {
    position: absolute;
    inset: 0;
    background: rgba(0,0,0,.45);
}

</style>
