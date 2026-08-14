<template>
    <div class="flex flex-col items-center px-4">
        <!-- Upload Cards -->
        <div class="flex flex-col md:flex-row gap-6 mb-4">
            <!-- Passport Front Card -->
            <div class="w-72 border rounded-xl p-4 flex flex-col items-stretch">
                <template v-if="validatingFront" class="cursor-pointer">
                    <Skeleton height="192px" class="w-full rounded-md mb-4" />
                    <Skeleton height="40px" class="w-full mb-2" />
                </template>
                <template v-else>
                    <img :src="passportFrontPreview || 'https://eovisas.com/public-assets/images/front.jpeg'" alt="Passport Front"
                        class="w-full rounded-md mb-4 max-h-48 object-fill" />
                    <input type="file" name="passportfront" id="passportfront" class="hidden" ref="passportFrontRef"
                        accept="image/*" @change="handleImageUpload('front', $event)">
                    <div class="flex gap-2">
                        <button
                            class="bg-black text-white px-4 py-2 rounded-md flex-1"
                            @click="passportFrontRef && triggerInput(passportFrontRef)"
                        >
                            Upload
                        </button>

                        <button
                            class="bg-blue-600 text-white px-4 py-2 rounded-md flex-1"
                            @click="openScanner('front')"
                        >
                            Scan
                        </button>
                    </div>
                </template>

                <div
                    v-if="cameraOpen"
                    class="fixed inset-0 bg-black/70 z-50 flex items-center justify-center"
                    @click.self="stopCamera"
                >
                    <div class="bg-white p-4 rounded-xl relative">

                        <button
                            @click="stopCamera"
                            class="absolute top-2 right-2 w-8 h-8 flex items-center justify-center rounded-full bg-red-500 text-white"
                        >
                            ✕
                        </button>

                        <div class="relative mt-7">
                            <video
                                ref="videoRef"
                                autoplay
                                playsinline
                                class="w-[400px] h-[300px] object-cover rounded"
                            ></video>

                            <canvas
                                ref="overlayCanvas"
                                class="absolute top-0 left-0 w-[400px] h-[300px] pointer-events-none"
                            ></canvas>

                            <!-- <div class="passport-frame">
                                <div class="passport-label">
                                    Align passport here
                                </div>
                            </div> -->
                        </div>
                        <p>
                            {{ scanMessage }}
                        </p>
                        <p class="text-center text-sm text-gray-600 mt-2">
                            Hold passport steady... {{ stableFrames }}/4
                        </p>

                        <div class="flex gap-2 mt-3">
                            <button
                                class="bg-blue-500 text-white px-4 py-2 rounded"
                                @click="switchCamera"
                            >
                                🔄 Switch Camera
                            </button>
                            <button
                                class="bg-green-600 text-white px-4 py-2 rounded"
                                @click="capturePassport"
                            >
                                Capture
                            </button>

                            <button
                                class="bg-gray-600 text-white px-4 py-2 rounded"
                                @click="stopCamera"
                            >
                                Close
                            </button>
                        </div>

                        <Dialog
                            v-model:visible="showCropper"
                            modal
                            maximizable
                            :style="{ width: '95vw' }"
                        >
                            <Cropper
                                ref="cropperRef"
                                :src="capturedImage"
                                :view-mode="0"
                                :autoCropArea="0.95"
                                :responsive="true"
                                :movable="true"
                                :zoomable="true"
                                :crop-box-movable="true"
                                :crop-box-resizable="true"
                            />

                            <template #footer>

                                <Button
                                    label="Retake"
                                    severity="secondary"
                                    @click="showCropper = false"
                                />

                                <Button
                                    label="Use Image"
                                    @click="saveCroppedPassport"
                                />

                            </template>
                        </Dialog>

                        <Dialog
                            v-model:visible="showPreview"
                            modal
                            header="Preview Passport"
                            :style="{ width: '700px' }"
                        >
                            <div class="flex justify-center">
                                <img
                                    :src="previewImage"
                                    class="max-w-full rounded-lg border"
                                />
                            </div>

                            <template #footer>

                                <Button
                                    label="Retake"
                                    severity="secondary"
                                    @click="retakePassport"
                                />

                                <Button
                                    label="Re-Crop"
                                    severity="info"
                                    @click="recropPassport"
                                />

                                <Button
                                    label="Confirm & Validate"
                                    severity="success"
                                    @click="confirmPassport"
                                />

                            </template>
                        </Dialog>
                    </div>
                </div>
            </div>

            <!-- Passport Back Card -->
            <div class="w-72 border rounded-xl p-4 flex flex-col items-stretch">
                <template v-if="validatingBack" class="cursor-pointer">
                    <Skeleton height="192px" class="w-full rounded-md mb-4" />
                    <Skeleton height="40px" class="w-full mb-2" />
                </template>
                <template v-else>
                    <img :src="passportBackPreview || 'https://eovisas.com/public-assets/images/back.jpeg'" alt="Passport Back"
                        class="w-full rounded-md mb-4 max-h-48 object-fill" />
                    <input type="file" name="passportback" id="passportback" class="hidden" ref="passportBackRef"
                        accept="image/*" @change="handleImageUpload('back', $event)">
                    <div class="flex gap-2">
                        <button
                            class="bg-black text-white px-4 py-2 rounded-md flex-1"
                            @click="passportBackRef && triggerInput(passportBackRef)"
                        >
                            Upload
                        </button>

                        <button
                            class="bg-blue-600 text-white px-4 py-2 rounded-md flex-1"
                            @click="openScanner('back')"
                        >
                            Scan
                        </button>
                    </div>
                </template>
            </div>
        </div>

        <!-- Supported file types -->
        <p class="text-sm text-center mb-6">Supported files: PNG, JPG, JPEG, pdf (Max 5MB each)</p>

        <div>
                <p><b>Note:</b></p>
                <p><b>Need clear scanned copy from printer, not from any mobile apps, for the smooth process of application </b></p>
                <p><b>We might contact you if the passport copies are not clear.</b></p>
            </div>

        <!-- Next Button -->
        <div class="w-full flex justify-between items-center mt-6">

            <!-- BACK BUTTON -->
            <Button
                label="Back"
                icon="pi pi-arrow-left"
                severity="secondary"
                @click="goBack"
            />

            <!-- NEXT BUTTON -->
            <Button
                label="Next"
                icon="pi pi-arrow-right"
                iconPos="right"
                severity="contrast"
                @click="NextStep('review')"
                :disabled="!passportFrontPreview || !passportBackPreview || !nextstep"
            />

        </div>
    </div>
</template>


<script setup lang="ts">
import { useToast } from 'primevue';
import { inject, ref, onMounted, watch, nextTick } from 'vue';
import validatePassport from '../../../../routes/passport/validate'
import validatePassportBack from '../../../../routes/passport/validateBack'
import Cropper from 'vue-cropperjs'
import 'cropperjs/dist/cropper.css'

const capturedImage = ref<string | null>(null);
const showCropper = ref(false);
const cropperRef = ref();

const previewImage = ref<string | null>(null);
const showPreview = ref(false);
const scanMessage = ref('Place passport inside camera view');

const triggerInput = inject('triggerInput') as ((payload: HTMLInputElement | null) => void) | Function;
const NextStep = inject('NextStep') as ((key: string) => void);
const imagevalidation = inject('imagevalidation') as ((payload: File) => Promise<boolean>) | Function;

const passportFrontRef = ref<HTMLInputElement | null>(null);
const passportBackRef = ref<HTMLInputElement | null>(null);
const toast = useToast();
const nextstep = ref(false);
const passportFrontPreview = ref<string | null>(null);
const passportBackPreview = ref<string | null>(null);
const passportFrontResponse = ref<{ type: string; card_no: string; issuer: string; date_of_expiry: string; first_name: string; last_name: string; date_of_birth: string } | null>(null);
const validatingFront = ref(false);
const validatingBack = ref(false);
const processingCanvas = ref<HTMLCanvasElement | null>(null);

const props = defineProps<{
    passportFront?: string | null;
    passportBack?: string | null;
}>();

const passportPoints = ref<any>(null);

defineExpose({
    passportFrontPreview,
    passportBackPreview,
    passportFrontResponse,
});

const goBack = () => {
    window.history.back()
}

const cameraOpen = ref(false);
const scanType = ref<'front' | 'back' | null>(null);
const videoRef = ref<HTMLVideoElement | null>(null);
const stream = ref<MediaStream | null>(null);
const cameraFacing = ref<'user' | 'environment'>('environment');

const passportRect = ref<any>(null);
const detectionInterval = ref<number | null>(null);
const stableFrames = ref(0);
const isCapturing = ref(false);
const overlayCanvas = ref<HTMLCanvasElement | null>(null);

const openCropper = async (image: string) => {
    capturedImage.value = image;
    showCropper.value = true;

    await nextTick();

    setTimeout(() => {
        cropperRef.value?.cropper?.reset();
        cropperRef.value?.cropper?.resize?.();
    }, 300);
};

const openScanner = async (
    type: 'front' | 'back'
) => {

    scanType.value = type;
    if (!(window as any).cv) {
        toast.add({
            severity: 'error',
            summary: 'OpenCV not loaded',
            detail: 'Please refresh page',
            life: 3000,
        });

        return;
    }
    stableFrames.value = 0;
    passportRect.value = null;
    passportPoints.value = null;
    isCapturing.value = false;
    cameraOpen.value = true;
    processingCanvas.value = document.createElement('canvas');

    stream.value =
        await navigator.mediaDevices.getUserMedia({
            video: {
                facingMode: cameraFacing.value
            }
        });

    nextTick(() => {

        if (videoRef.value) {
            videoRef.value.srcObject = stream.value;
            if (detectionInterval.value) {
                clearInterval(detectionInterval.value);
            }

            stableFrames.value = 0;
            passportRect.value = null;
            passportPoints.value = null;
            isCapturing.value = false;

            videoRef.value.onloadedmetadata = () => {

            if (overlayCanvas.value && videoRef.value) {

                overlayCanvas.value.width =
                    videoRef.value.videoWidth;

                overlayCanvas.value.height =
                    videoRef.value.videoHeight;
            }

            startPassportDetection();
        };
        }

    });
};

const capturePassport = () => {

    if (!videoRef.value) {
        return;
    }

    const canvas =
        document.createElement('canvas');

    canvas.width =
        videoRef.value.videoWidth;

    canvas.height =
        videoRef.value.videoHeight;

    const ctx =
        canvas.getContext('2d');

    ctx?.drawImage(
        videoRef.value,
        0,
        0,
        canvas.width,
        canvas.height
    );

    capturedImage.value =
        canvas.toDataURL(
            'image/jpeg',
            0.95
        );

    showCropper.value = true;
};

const saveCroppedPassport = () => {

    const canvas =
        cropperRef.value.cropper
            .getCroppedCanvas();

    previewImage.value =
        canvas.toDataURL(
            'image/jpeg',
            0.95
        );

    showCropper.value = false;
    showPreview.value = true;
};

const confirmPassport = async () => {

    if (!previewImage.value) {
        return;
    }

    showPreview.value = false;

    stopCamera();

    await processPassportBase64(
        scanType.value!,
        previewImage.value
    );
};

const recropPassport = () => {

    showPreview.value = false;
    showCropper.value = true;
};

const retakePassport = async () => {

    showPreview.value = false;
    previewImage.value = null;

    stopCamera();

    await openScanner(
        scanType.value!
    );
};

const startPassportDetection = () => {
    if (!cameraOpen.value) {
        clearInterval(
            detectionInterval.value!
        );
        return;
    }
    detectionInterval.value = window.setInterval(() => {

        const result = detectPassport();

         if ((result?.blurScore ?? 999) < 25) {
            scanMessage.value = 'Hold passport steady';
            stableFrames.value = 0;
            return;
        }

        if (!result || !result.rect) {
            stableFrames.value = 0;
            passportRect.value = null;
            passportPoints.value = null;
            isCapturing.value = false;

            if (overlayCanvas.value) {
                const ctx =
                    overlayCanvas.value.getContext('2d');

                ctx?.clearRect(
                    0,
                    0,
                    overlayCanvas.value.width,
                    overlayCanvas.value.height
                );
            }
            return;
        }

        const previousRect = passportRect.value;

        passportRect.value = result.rect;
        passportPoints.value = result.points;

        const ctx =
            overlayCanvas.value?.getContext('2d');

        drawPassportGuide(
            result.points
        );

        if (!videoRef.value) return;

        const frameArea =
            videoRef.value.videoWidth *
            videoRef.value.videoHeight;

        const passportArea =
            result.rect.width *
            result.rect.height;

        if (
            passportArea / frameArea < 0.18
        ) {
            stableFrames.value = 0;

            scanMessage.value =
                'Move passport closer';

            return;
        }

        if (!previousRect) {
            stableFrames.value = 1;
        } else {
            const previousCenterX =
                previousRect.x +
                previousRect.width / 2;

            const previousCenterY =
                previousRect.y +
                previousRect.height / 2;

            const currentCenterX =
                result.rect.x +
                result.rect.width / 2;

            const currentCenterY =
                result.rect.y +
                result.rect.height / 2;

            const moved =
                Math.abs(
                    previousCenterX -
                    currentCenterX
                ) +
                Math.abs(
                    previousCenterY -
                    currentCenterY
                );

            if (moved < 50) {
                stableFrames.value++;
            } else {
                stableFrames.value = 0;
            }
        }
        scanMessage.value =
            `Capturing in ${Math.max(
                0,
                8 - stableFrames.value
            )}`;
        if (
            stableFrames.value >= 4 &&
            !isCapturing.value
        ) {
            isCapturing.value = true;

            clearInterval(
                detectionInterval.value!
            );

            autoCapturePassport();
        }

    }, 200);
};

const detectPassport = () => {

    if (
        !videoRef.value ||
        !(window as any).cv
    ) {
        return null;
    }

    const cv = (window as any).cv;

    const canvas =
        processingCanvas.value!;

    canvas.width = 640;
    canvas.height = 480;

    if (!videoRef.value) {
        return null;
    }

    const ctx =
        canvas.getContext('2d');

    ctx?.drawImage(
        videoRef.value,
        0,
        0,
        640,
        480
    );

    const src =
        cv.imread(canvas);

    const gray =
        new cv.Mat();

    const blur =
        new cv.Mat();

    const edges =
        new cv.Mat();

    cv.cvtColor(
        src,
        gray,
        cv.COLOR_RGBA2GRAY
    );

    cv.GaussianBlur(
        gray,
        blur,
        new cv.Size(5,5),
        0
    );

    cv.equalizeHist(gray, gray);

    cv.Canny(gray, edges, 75, 200);

    const laplacian =
        new cv.Mat();

    cv.Laplacian(
        gray,
        laplacian,
        cv.CV_64F
    );

    const mean =
        new cv.Mat();

    const stddev =
        new cv.Mat();

    cv.meanStdDev(
        laplacian,
        mean,
        stddev
    );

    const blurScore =
        stddev.doubleAt(0, 0);

    const kernel =
        cv.Mat.ones(3, 3, cv.CV_8U);

    cv.dilate(
        edges,
        edges,
        kernel
    );

    kernel.delete();

    const contours =
        new cv.MatVector();

    const hierarchy =
        new cv.Mat();

    cv.findContours(
        edges,
        contours,
        hierarchy,
        cv.RETR_EXTERNAL,
        cv.CHAIN_APPROX_SIMPLE
    );

    // console.log(
    //     "Contours:",
    //     contours.size()
    // );

    let bestRect = null;
    let bestPoints = null;
    let maxArea = 0;

    for (
        let i = 0;
        i < contours.size();
        i++
    ) {

        const contour =
            contours.get(i);

        const peri =
            cv.arcLength(
                contour,
                true
            );

        const approx =
            new cv.Mat();

        cv.approxPolyDP(
            contour,
            approx,
            0.02 * peri,
            true
        );

        // if (approx.rows === 4) {
        if (approx) {

            const rect =
                cv.boundingRect(
                    approx
                );

            const area =
                rect.width *
                rect.height;

            const ratio =
                rect.width /
                rect.height;

            // console.log({
            //     area,
            //     ratio,
            //     width: rect.width,
            //     height: rect.height
            // });

            if (
                area > 10000 &&
                area > maxArea &&
                ratio > 1.15 &&
                ratio < 1.80
            ) {
                maxArea = area;
                const scaleX =
                    videoRef.value.videoWidth / 640;

                const scaleY =
                    videoRef.value.videoHeight / 480;
                bestRect = {
                    x: rect.x * scaleX,
                    y: rect.y * scaleY,
                    width: rect.width * scaleX,
                    height: rect.height * scaleY
                };
                bestPoints = [];

                for (let j = 0; j < 4; j++) {

                    bestPoints.push({
                        x:
                            approx.data32S[j * 2] *
                            scaleX,

                        y:
                            approx.data32S[j * 2 + 1] *
                            scaleY
                    });
                }
            }
        }

        approx.delete();
        contour.delete();
    }

    src.delete();
    gray.delete();
    blur.delete();
    edges.delete();
    contours.delete();
    hierarchy.delete();
    laplacian.delete();
    mean.delete();
    stddev.delete();

    return {
        rect: bestRect,
        points: bestPoints,
        blurScore
    };
};

const orderPoints = (pts:any[]) => {

    const rect = [];

    const sum =
        pts.map(p => p.x + p.y);

    const diff =
        pts.map(p => p.y - p.x);

    rect[0] = pts[sum.indexOf(Math.min(...sum))]; // top-left
    rect[2] = pts[sum.indexOf(Math.max(...sum))]; // bottom-right
    rect[1] = pts[diff.indexOf(Math.min(...diff))]; // top-right
    rect[3] = pts[diff.indexOf(Math.max(...diff))]; // bottom-left

    return rect;
};

const drawPassportGuide = (
    points: any[]
) => {

    if (!overlayCanvas.value)
        return;

    const ctx =
        overlayCanvas.value.getContext(
            '2d'
        );

    if (!ctx) return;

    ctx.clearRect(
        0,
        0,
        overlayCanvas.value.width,
        overlayCanvas.value.height
    );

    ctx.strokeStyle = '#22c55e';
    ctx.lineWidth = 5;

    ctx.shadowColor = '#22c55e';
    ctx.shadowBlur = 15;


    // if (!points || points.length !== 4) {
    //     return;
    // }

    if (!points) {
        return;
    }

    const ordered = orderPoints(points);

    ctx.beginPath();
    ctx.moveTo(ordered[0].x, ordered[0].y);
    ctx.lineTo(ordered[1].x, ordered[1].y);
    ctx.lineTo(ordered[2].x, ordered[2].y);
    ctx.lineTo(ordered[3].x, ordered[3].y);
    ctx.closePath();
    ctx.fillStyle = 'rgba(34,197,94,0.15)';
    ctx.fill();
    ctx.stroke();
    };

const cropAndCorrectPassport = (
    points:any
) => {

    if (!videoRef.value) {
        return null;
    }

    const cv = (window as any).cv;

    const canvas =
        document.createElement('canvas');

    canvas.width =
        videoRef.value.videoWidth;

    canvas.height =
        videoRef.value.videoHeight;

    const ctx =
        canvas.getContext('2d');

    ctx?.drawImage(
        videoRef.value!,
        0,
        0
    );

    const src =
        cv.imread(canvas);

    const dst =
        new cv.Mat();

    // if (!points || points.length !== 4) {
    //     return null;
    // }

    if (!points) {
        return null;
    }

    const ordered =
    orderPoints(points);

    const srcTri = cv.matFromArray(
        4,
        1,
        cv.CV_32FC2,
        [
            ordered[0].x, ordered[0].y,
            ordered[1].x, ordered[1].y,
            ordered[2].x, ordered[2].y,
            ordered[3].x, ordered[3].y
        ]
    );
    const dstTri =
        cv.matFromArray(
            4,
            1,
            cv.CV_32FC2,
            [
                0,0,
                900,0,
                900,600,
                0,600
            ]
        );

    const M =
        cv.getPerspectiveTransform(
            srcTri,
            dstTri
        );

    cv.warpPerspective(
        src,
        dst,
        M,
        new cv.Size(900,600)
    );

    const outCanvas =
        document.createElement('canvas');

    cv.imshow(
        outCanvas,
        dst
    );

    const base64 =
        outCanvas.toDataURL(
            'image/jpeg',
            0.95
        );

    src.delete();
    dst.delete();
    M.delete();

    srcTri.delete();
    dstTri.delete();

    return base64;
};

const autoCapturePassport = async () => {

    if (!passportRect.value)
        return;

    const base64 =
        cropAndCorrectPassport(
            passportPoints.value
        );

    if (!base64) {
        return;
    }

    await openCropper(base64);

    stream.value?.getTracks()
        .forEach(track => track.stop());

    if (videoRef.value) {
        videoRef.value.srcObject = null;
    }


    isCapturing.value = false;
};

const stopCamera = () => {
    if (overlayCanvas.value) {
        const ctx = overlayCanvas.value.getContext('2d');
        ctx?.clearRect(
            0,
            0,
            overlayCanvas.value.width,
            overlayCanvas.value.height
        );
    }
    stableFrames.value = 0;
    passportRect.value = null;
    passportPoints.value = null;
    cameraOpen.value = false;
    isCapturing.value = false;
    
    stream.value?.getTracks()
        .forEach(track =>
            track.stop()
        );

    stream.value = null;

    if (videoRef.value) {
        videoRef.value.srcObject = null;
    }

    if (detectionInterval.value) {
        clearInterval(
            detectionInterval.value
        );
        detectionInterval.value = null;
    }
};

const switchCamera = async () => {

    cameraFacing.value =
        cameraFacing.value === 'environment'
            ? 'user'
            : 'environment';

    stream.value?.getTracks().forEach(
        track => track.stop()
    );

    stream.value =
        await navigator.mediaDevices.getUserMedia({
            video: {
                facingMode: cameraFacing.value
            }
        });

    if (videoRef.value) {

        videoRef.value.srcObject =
            stream.value;

        videoRef.value.onloadedmetadata = () => {

            if (detectionInterval.value) {
                clearInterval(detectionInterval.value);
            }

            stableFrames.value = 0;
            passportRect.value = null;
            passportPoints.value = null;
            isCapturing.value = false;

            if (overlayCanvas.value) {
                const ctx =
                    overlayCanvas.value.getContext('2d');

                ctx?.clearRect(
                    0,
                    0,
                    overlayCanvas.value.width,
                    overlayCanvas.value.height
                );
            }

            if (overlayCanvas.value && videoRef.value) {

                overlayCanvas.value.width =
                    videoRef.value.videoWidth;

                overlayCanvas.value.height =
                    videoRef.value.videoHeight;
            }

            startPassportDetection();
        };
    }
};
const processPassportBase64 = async (
    type: 'front' | 'back',
    base64String: string
) => {

    if (type === 'front') {

        validatingFront.value = true;
        try{

        const url = validatePassport.url();

        const formData = new FormData();

        const arr = base64String.split(',');
        const mime =
            arr[0].match(/:(.*?);/)?.[1] ||
            'image/jpeg';

        const bstr = atob(arr[1]);

        let n = bstr.length;

        const u8arr = new Uint8Array(n);

        while (n--) {
            u8arr[n] = bstr.charCodeAt(n);
        }

        const blob = new Blob(
            [u8arr],
            { type: mime }
        );

        formData.append(
            'passport_image',
            blob,
            'passport_front.jpg'
        );

        const csrf =
            document
                .querySelector(
                    'meta[name="csrf-token"]'
                )
                ?.getAttribute('content');
        
        const response = await fetch(
            url,
            {
                method: 'POST',
                body: formData,
                headers: {
                    'X-CSRF-TOKEN':
                        csrf || ''
                }
            }
        );

        const data =
            await response.json();
        
        localStorage.setItem(
            'passportFrontResponse',
            JSON.stringify(data.mrz_data)
        );

        passportFrontResponse.value =
            data.mrz_data;

        if (!data.success) {

            passportFrontPreview.value = null;
            localStorage.removeItem('passportFront');
            nextstep.value = false;
            validatingFront.value = false;

            toast.add({
                severity: 'error',
                summary: 'Validation Failed',
                detail: data.message || 'Passport validation failed.',
                life: 5000,
                group: 'br',
            });

            return;
        }

        passportFrontPreview.value =
            base64String;

        localStorage.setItem(
            'passportFront',
            base64String
        );

        validatingFront.value = false;

        toast.add({
            severity: 'success',
            summary: 'Validation Successful',
            detail: 'Passport front side validated successfully.',
            life: 3000,
            group: 'br',
        });

        } catch (error) {

            console.error(
                'VALIDATION ERROR',
                error
            );

            passportFrontPreview.value = null;
            localStorage.removeItem('passportFront');
            nextstep.value = false;
            validatingFront.value = false;

            toast.add({
                severity: 'error',
                summary: 'Validation Error',
                detail: String(error),
                life: 5000,
            });
        }
    }

    if (type === 'back') {
        validatingBack.value = true;
        try {

            const arr = base64String.split(',');

            const mime =
                arr[0].match(/:(.*?);/)?.[1] ||
                'image/jpeg';

            const bstr = atob(arr[1]);

            let n = bstr.length;

            const u8arr = new Uint8Array(n);

            while (n--) {
                u8arr[n] = bstr.charCodeAt(n);
            }

            const blob = new Blob(
                [u8arr],
                { type: mime }
            );

            const formData = new FormData();

            formData.append(
                'passport_back',
                blob,
                'passport_back.jpg'
            );

            const frontPassportNumber =
                passportFrontResponse.value?.card_no ||
                localStorage.getItem('passportNumber') ||
                '';

            formData.append(
                'front_passport_number',
                frontPassportNumber
            );

            console.log(formData.get('front_passport_number'));

            const csrf =
                document
                    .querySelector(
                        'meta[name="csrf-token"]'
                    )
                    ?.getAttribute('content');

            const url =
                validatePassportBack.url();

            const response = await fetch(
                url,
                {
                    method: 'POST',
                    body: formData,
                    headers: {
                        'X-CSRF-TOKEN':
                            csrf || ''
                    }
                }
            );

            const data =
                await response.json();

            if (!data.success) {
                passportBackPreview.value = null;
                localStorage.removeItem('passportBack');
                nextstep.value = false;
                validatingBack.value = false;
                toast.add({
                    severity: 'error',
                    summary: 'Validation Failed',
                    detail:
                        data.message ||
                        'Passport back validation failed.',
                    life: 5000,
                    group: 'br',
                });

                passportBackPreview.value = null;
                localStorage.removeItem('passportBack');
                nextstep.value = false;
                validatingBack.value = false;

                return;
            }

            passportBackPreview.value =
                base64String;

            localStorage.setItem(
                'passportBack',
                base64String
            );

            validatingBack.value = false;

            toast.add({
                severity: 'success',
                summary: 'Validation Successful',
                detail:
                    'Passport back side validated successfully.',
                life: 3000,
                group: 'br',
            });

        } catch (error: any) {
            passportBackPreview.value = null;
            localStorage.removeItem('passportBack');
            nextstep.value = false;
            validatingBack.value = false;

            toast.add({
                severity: 'error',
                summary: 'Validation Failed',
                detail:
                    error?.message ||
                    'Passport back validation failed.',
                life: 5000,
                group: 'br',
            });

            return;
        }
    }

    nextstep.value = !!(
        passportFrontPreview.value &&
        passportBackPreview.value
    );
};

const handleImageUpload = async (type: 'front' | 'back', event: Event): Promise<void> => {
    const target = event.target as HTMLInputElement;
    const file = target.files?.[0];
    if (!file) {
        toast.add({
            severity: 'error',
            summary: 'File Upload Error',
            detail: 'No file selected.',
            life: 3000,
            group: 'br',
        });
        return;
    }
    const maxSize = 5 * 1024 * 1024;
    if (file.size > maxSize) {
        toast.add({
            severity: 'error',
            summary: 'File Too Large',
            detail: 'File size must be less than 5 MB.',
            life: 3000,
            group: 'br',
        });
        return;
    }
    const isValid = await imagevalidation(file);
    if (!isValid) {
        toast.add({
            severity: 'error',
            summary: 'Invalid File',
            detail: 'Please upload a valid image file.',
            life: 3000,
            group: 'br',
        });
        return;
    }
    const reader = new FileReader();
    reader.onload = async () => {
        const base64String = reader.result as string;
        if (type === 'front') {

            const url = validatePassport.url();
            // Prepare FormData for API
            const formData = new FormData();
            // Convert base64 to Blob
            const arr = base64String.split(',');
            const mime = arr[0].match(/:(.*?);/)?.[1] || 'image/jpeg';
            const bstr = atob(arr[1]);
            let n = bstr.length;
            const u8arr = new Uint8Array(n);
            while (n--) {
                u8arr[n] = bstr.charCodeAt(n);
            }
            const blob = new Blob([u8arr], { type: mime });
            formData.append('passport_image', blob, 'passport_front.jpg');
            let csrfToken = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content');
            validatingFront.value = true;
            try {
                const response = await fetch(url, {
                    method: 'POST',
                    body: formData,
                    headers: {
                        'X-CSRF-TOKEN': csrfToken || '',
                    },
                });
                const data = await response.json();
                //set reponse in localStorage
                localStorage.setItem('passportFrontResponse', JSON.stringify(data.mrz_data));
                passportFrontResponse.value = data.mrz_data;

                const frontPassportNumber =
                    data.mrz_data?.passport_number ||
                    data.mrz_data?.passport_no ||
                    data.mrz_data?.document_number ||
                    data.mrz_data?.card_no;

                localStorage.setItem(
                    'passportNumber',
                    frontPassportNumber ?? ''
                );

                if (!data.success) {
                    toast.add({
                        severity: 'error',
                        summary: 'Validation Failed',
                        detail: data.message || 'Passport validation failed.',
                        life: 3000,
                        group: 'br',
                    });
                    localStorage.removeItem('passportFront');
                    passportFrontPreview.value = null;
                    nextstep.value = false;
                    validatingFront.value = false;
                    return;
                }
                else if (data.success) {
                    toast.add({
                        severity: 'success',
                        summary: 'Validation Successful',
                        detail: 'Passport front side validated successfully.',
                        life: 3000,
                        group: 'br',
                    });
                    passportFrontPreview.value = base64String;
                    localStorage.setItem('passportFront', base64String);
                    nextstep.value = true;
                }

                toast.add({
                    severity: 'success',
                    summary: 'File Uploaded',
                    detail: 'Passport front side uploaded successfully.',
                    life: 3000,
                    group: 'br',
                });
                validatingFront.value = false;
                return;

            } catch (error) {
                toast.add({
                    severity: 'error',
                    summary: 'Network Error',
                    detail: 'Could not validate passport. Please try again.',
                    life: 3000,
                    group: 'br',
                });
                console.error('Error validating passport front:', error);
                passportFrontPreview.value = null;
                localStorage.removeItem('passportFront');
                nextstep.value = false;
                validatingFront.value = false;
                return;
            }
        } else {
            validatingBack.value = true;
            try {
                // Convert base64 → Blob
                const arr = base64String.split(',');
                const mime = arr[0].match(/:(.*?);/)?.[1] || 'image/jpeg';
                const bstr = atob(arr[1]);
                let n = bstr.length;
                const u8arr = new Uint8Array(n);
                while (n--) {
                    u8arr[n] = bstr.charCodeAt(n);
                }

                const blob = new Blob([u8arr], { type: mime });

                const formData = new FormData();
                formData.append('passport_back', blob, 'passport_back.jpg');
                const frontPassportNumber_old =
                    passportFrontResponse.value?.card_no ||
                    localStorage.getItem('passportNumber') ||
                    '';

                formData.append(
                    'front_passport_number',
                    frontPassportNumber_old
                );

                console.log(formData.get('front_passport_number'));
                const csrf = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content')
                const url = validatePassportBack.url();
                nextstep.value = false;
                const response = await fetch(url, {
                    method: 'POST',
                    body: formData,
                    headers: { 'X-CSRF-TOKEN': csrf || '' },

                });

                const data = await response.json();

                const frontPassportNumber =
                    localStorage.getItem('passportNumber');

                const backPassportNumber =
                    data.passport_number ||
                    data.data?.passport_number ||
                    data.card_no;

                if (
                    frontPassportNumber &&
                    backPassportNumber &&
                    frontPassportNumber !== backPassportNumber
                ) {
                    passportBackPreview.value = null;
                    localStorage.removeItem('passportBack');
                    nextstep.value = false;
                    validatingBack.value = false;

                    toast.add({
                        severity: 'error',
                        summary: 'Passport Mismatch',
                        detail: 'Front and back passport numbers do not match.',
                        group: 'br',
                        life: 5000
                    });

                    return;
                }

                if (!data.success) {
                    throw new Error(data.message || 'Passport back validation failed');
                }

                // ✅ Only set if valid
                passportBackPreview.value = base64String;
                localStorage.setItem('passportBack', base64String);
                nextstep.value = true;
                toast.add({
                    severity: 'success',
                    summary: 'Validation Successful',
                    detail: 'Passport back side validated successfully.',
                    life: 3000,
                    group: 'br',
                });
                validatingBack.value = false;

            } catch (error) {
                toast.add({
                    severity: 'error',
                    summary: 'Validation Failed',
                    detail: String(error),
                    life: 3000,
                    group: 'br',
                });

                console.error('Error validating passport back:', error);
                passportBackPreview.value = null;
                localStorage.removeItem('passportBack');
                nextstep.value = false;
                validatingBack.value = false;
                return;
            }
        }
    };

    reader.readAsDataURL(file);
};

onMounted(() => {
    if (props.passportFront) {
        passportFrontPreview.value = props.passportFront;
    }

    if (props.passportBack) {
        passportBackPreview.value = props.passportBack;
    }

    nextstep.value = !!(passportFrontPreview.value && passportBackPreview.value);
});

watch(
    () => [props.passportFront, props.passportBack],
    ([front, back]) => {

        // ✅ load backend values ONLY if preview is empty
        if (front && !passportFrontPreview.value) {
            passportFrontPreview.value = front;
        }

        if (back && !passportBackPreview.value) {
            passportBackPreview.value = back;
        }

        nextstep.value = !!(passportFrontPreview.value && passportBackPreview.value);
    },
    { immediate: true }
);

</script>

<style>
    video{
        width: 400px;
        height: 300px;
    }

    .passport-frame {
        position: absolute;
        left: 50%;
        top: 50%;
        width: 280px;
        height: 190px;
        transform: translate(-50%, -50%);
        border: 4px solid #22c55e;
        border-radius: 12px;
        box-shadow: 0 0 20px rgba(34,197,94,.8);
        pointer-events: none;
    }

    .passport-label {
        position: absolute;
        bottom: -30px;
        left: 50%;
        transform: translateX(-50%);
        color: white;
        background: rgba(0,0,0,.7);
        padding: 4px 10px;
        border-radius: 6px;
        font-size: 12px;
    }

    .cropper-container {
        width: 100% !important;
    }

        /* Crop box border */
    .cropper-crop-box,
    .cropper-view-box {
        outline: 4px solid #22c55e !important;
        outline-color: #22c55e !important;
    }

    /* Resize handles */
    .cropper-point {
        width: 16px !important;
        height: 16px !important;
        opacity: 1 !important;
    }

    /* Corner handles */
    .cropper-point.point-ne,
    .cropper-point.point-nw,
    .cropper-point.point-se,
    .cropper-point.point-sw {
        width: 20px !important;
        height: 20px !important;
    }

    /* Crop box lines */
    .cropper-line {
        background-color: #22c55e !important;
        opacity: 1 !important;
        height: 4px !important;
    }

    /* Darken outside area */
    .cropper-modal {
        opacity: 0.7 !important;
    }

    .cropper-face {
        background-color: rgba(34, 197, 94, 0.15) !important;
    }
</style>
