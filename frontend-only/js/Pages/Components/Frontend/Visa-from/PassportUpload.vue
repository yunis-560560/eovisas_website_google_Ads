<template>
    <div class="flex flex-col items-center px-4">

        <!-- Desktop: hand the scan off to the applicant's phone via QR -->
        <template v-if="isDesktop && !bothCaptured">
            <PassportQrHandoff class="mb-4" @completed="qrCompleted" />
            <p class="text-xs uppercase tracking-wider text-gray-400 mb-4">
                or upload on this computer
            </p>
        </template>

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
                            v-if="isMobile"
                            class="bg-blue-600 text-white px-4 py-2 rounded-md flex-1"
                            @click="openFront()"
                        >
                            Scan
                        </button>

                    </div>
                </template>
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
                            v-if="isMobile"
                            class="bg-blue-600 text-white px-4 py-2 rounded-md flex-1"
                            @click="openBack()"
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

    <PassportScanner
        v-model="scannerOpen"
        :scan-type="scanType"
        @captured="passportCaptured"
    />

    <PassportCrop
        v-model="cropOpen"
        :src="cropSrc"
        :side="cropSide"
        :detected-corners="detectedCorners"
        :detection-width="detectionWidth"
        :detection-height="detectionHeight"
        @confirmed="cropConfirmed"
        @retake="cropRetake"
    />
</template>


<script setup lang="ts">
import { useToast } from 'primevue';
import { computed, inject, ref, onMounted, watch, nextTick } from 'vue';
import validatePassport from '../../../../routes/passport/validate'
import validatePassportBack from '../../../../routes/passport/validateBack'
import PassportScanner from "./PassportScanner.vue";
import PassportCrop from "./PassportCrop.vue";
import PassportQrHandoff from "./PassportQrHandoff.vue";
import type { Point } from "./utils/perspective.ts";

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

const scannerOpen = ref(false);

const scanType = ref<"front" | "back">("front");

const cropOpen = ref(false);

const cropSrc = ref<string | null>(null);

const cropSide = ref<"front" | "back">("front");

const detectionWidth = ref(0);
const detectionHeight = ref(0);

// Where the image being cropped came from, so "Retake" knows what to reopen
const cropSource = ref<"camera" | "upload">("camera");

// The QR handoff is only useful on a machine without a decent camera
const isDesktop = ref(false);

const bothCaptured = computed(
    () => !!(passportFrontPreview.value && passportBackPreview.value)
);

const props = defineProps<{
    passportFront?: string | null;
    passportBack?: string | null;
}>();

const detectedCorners = ref<Point[]>();

const isMobile = ref(false);

onMounted(() => {
    isMobile.value =
        /Android|iPhone|iPad|iPod|Opera Mini|IEMobile|Mobile/i.test(
            navigator.userAgent
        );
});

defineExpose({
    passportFrontPreview,
    passportBackPreview,
    passportFrontResponse,
});

const goBack = () => {
    window.history.back()
}

function openFront() {

    scanType.value = "front";

    scannerOpen.value = true;

}

function openBack() {
    if (!localStorage.getItem('passportNumber')) {

        toast.add({
            severity: 'warn',
            summary: 'Front Side First',
            detail: 'Please scan the passport front side first.',
            life: 3000,
            group: 'br',
        });

        return;

    }

    scanType.value = "back";

    scannerOpen.value = true;

}

function passportCaptured(data: {
    side: "front" | "back";
    file: File;
    corners?: Point[];
    detectionWidth: number;
    detectionHeight: number;
}) {

    detectedCorners.value = data.corners;

    detectionWidth.value = data.detectionWidth;

    detectionHeight.value = data.detectionHeight;

    scannerOpen.value = false;

    startPassportCrop(
        data.side,
        data.file,
        "camera"
    );

}

/*
 * Every image goes through the crop screen before validation, so the user
 * can pin the passport's exact corners and we can flatten out the
 * perspective skew of a hand-held photo.
 */
async function startPassportCrop(
    type: "front" | "back",
    file: File,
    source: "camera" | "upload"
) {

    if (!file.type.startsWith("image/")) {
        toast.add({
            severity: 'error',
            summary: 'Invalid File Type',
            detail: 'Please upload a valid image file.',
            life: 3000,
            group: 'br',
        });
        return;
    }

    /*
     * Only a light guard here. The crop step re-encodes the photo to well
     * under the 1 MB upload limit, so full-size camera shots and gallery
     * photos are fine at this point — they get checked again once cropped.
     */
    const maxSourceSize = 15 * 1024 * 1024;

    if (file.size > maxSourceSize) {
        toast.add({
            severity: 'error',
            summary: 'File Too Large',
            detail: 'Please choose an image smaller than 15 MB.',
            life: 3000,
            group: 'br',
        });
        return;
    }

    const reader = new FileReader();

    reader.onload = () => {
        cropSrc.value = reader.result as string;
        cropSide.value = type;
        cropSource.value = source;
        cropOpen.value = true;
    };

    reader.readAsDataURL(file);

}

function cropConfirmed(data: {
    side: "front" | "back";
    file: File;
    dataUrl: string;
}) {

    cropOpen.value = false;

    handlePassportFile(
        data.side,
        data.file
    );

}

/*
 * The phone finished scanning — drop its images straight into the same
 * spots the on-screen flow would have filled.
 */
function qrCompleted(data: {
    front: string | null;
    back: string | null;
    mrz_data: Record<string, any> | null;
}) {

    if (data.front) {
        passportFrontPreview.value = data.front;
        localStorage.setItem('passportFront', data.front);
    }

    if (data.back) {
        passportBackPreview.value = data.back;
        localStorage.setItem('passportBack', data.back);
    }

    if (data.mrz_data) {

        passportFrontResponse.value = data.mrz_data as any;

        localStorage.setItem(
            'passportFrontResponse',
            JSON.stringify(data.mrz_data)
        );

        const number = data.mrz_data.passport_number
            || data.mrz_data.passport_no
            || data.mrz_data.document_number
            || data.mrz_data.card_no
            || '';

        localStorage.setItem('passportNumber', String(number));

    }

    nextstep.value = !!(passportFrontPreview.value && passportBackPreview.value);

    toast.add({
        severity: 'success',
        summary: 'Passport Received',
        detail: 'Both pages came in from your phone.',
        life: 4000,
        group: 'br',
    });

}

function cropRetake(side: "front" | "back") {

    cropOpen.value = false;

    cropSrc.value = null;

    // Camera shots go back to the scanner; uploads just close the screen
    if (cropSource.value === "camera") {
        scanType.value = side;
        scannerOpen.value = true;
    }

}

async function handlePassportFile(
    type: "front" | "back",
    file: File
) {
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
        const blob = base64ToBlob(base64String);
        if (type === 'front') {

            const url = validatePassport.url();
            // Prepare FormData for API
            const formData = new FormData();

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
}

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

    await startPassportCrop(type, file, "upload");

    target.value = "";
    
};

onMounted(() => {

    isDesktop.value = window.matchMedia('(min-width: 1024px)').matches;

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

function base64ToBlob(base64: string): Blob {

    const arr = base64.split(",");

    const mime =
        arr[0].match(/:(.*?);/)?.[1] ||
        "image/jpeg";

    const bstr = atob(arr[1]);

    let n = bstr.length;

    const u8arr = new Uint8Array(n);

    while (n--) {

        u8arr[n] = bstr.charCodeAt(n);

    }

    return new Blob([u8arr], {
        type: mime
    });

}

</script>

<style>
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
