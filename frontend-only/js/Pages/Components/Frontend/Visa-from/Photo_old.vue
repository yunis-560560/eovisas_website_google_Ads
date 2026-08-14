<template>
    <!-- Upload image screen -->
    <div class="flex flex-col items-center flex-grow px-4 text-center" v-if="!previewUrl && !checking">
        <div class="mb-4 text-base sm:text-lg font-semibold underline">Sample photo</div>
        <div class="relative w-96 h-64 sm:w-120 sm:h-80 lg:w-[630px] lg:h-[420px] overflow-hidden">
            <img :src="'https://eovisas.com/public-assets/images/profile.jpeg'" alt="Image" id="profile-img"
                class="object-cover w-full h-full" />
            <div class="absolute top-[30%] left-0 w-full h-0.5 bg-white"></div>
            <div class="absolute top-[50%] left-0 w-full h-0.5 bg-white"></div>
            <div class="absolute left-[40%] bottom-0 h-1/2 w-0.5 bg-white"></div>
            <div class="absolute right-[40%] bottom-0 h-1/2 w-0.5 bg-white"></div>
        </div>

        <!-- Upload Button -->
        <div class="mt-5 w-full flex justify-center">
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
import { ref, onMounted, watch } from 'vue';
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

            previewUrl.value = base64String;
            localStorage.setItem('userPhoto', base64String);

            const img = new Image();

            img.crossOrigin = 'anonymous';
            img.src = base64String;

            img.onload = async () => {

                // ---- Face Detection ----
                const detections = await faceapi.detectAllFaces(
                    img,
                    new faceapi.SsdMobilenetv1Options({
                        minConfidence: 0.7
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
                if (maxDiff > 420) {
                    toast.add({
                        severity: 'warn',
                        summary: 'Background Warning',
                        detail: 'Try using a cleaner background for best results.',
                        life: 3000,
                        group: 'br',
                    });
                }

                // ---- SUCCESS ----
                result.value = 'clear';
                checking.value = false;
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

    const MODEL_URL = '/face-api.js-models-master/ssd_mobilenetv1/';
    await faceapi.nets.ssdMobilenetv1.loadFromUri(MODEL_URL);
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

</script>

<style scoped>
button[disabled] {
    opacity: 0.5;
    cursor: not-allowed;
}
</style>
