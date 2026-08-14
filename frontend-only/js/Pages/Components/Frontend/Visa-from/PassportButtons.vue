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
                            v-if="isMobile"
                            class="bg-blue-600 text-white px-4 py-2 rounded-md flex-1"
                            @click="$emit('front')"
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
                            @click="$emit('back')"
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

import { inject, ref, onMounted, watch, nextTick } from 'vue';

import { useToast } from 'primevue';

import validatePassport from '../../../../routes/passport/validate'
import validatePassportBack from '../../../../routes/passport/validateBack'

const validatingFront = ref(false);
const validatingBack = ref(false);
const passportFrontPreview = ref<string | null>(null);
const passportFrontRef = ref<HTMLInputElement | null>(null);
const triggerInput = inject('triggerInput') as ((payload: HTMLInputElement | null) => void) | Function;
const passportBackPreview = ref<string | null>(null);
const passportBackRef = ref<HTMLInputElement | null>(null);

const imagevalidation = inject('imagevalidation') as ((payload: File) => Promise<boolean>) | Function;

const passportFrontResponse = ref<{ type: string; card_no: string; issuer: string; date_of_expiry: string; first_name: string; last_name: string; date_of_birth: string } | null>(null);

const toast = useToast();

const NextStep = inject('NextStep') as ((key: string) => void);
const nextstep = ref(false);

defineExpose({
    passportFrontPreview,
    passportBackPreview,
    passportFrontResponse,
});

const goBack = () => {
    window.history.back()
    }
const emit = defineEmits([
        'front',

        'back',

        'scannerProcessed'

    ])

const props = defineProps<{

    scannedPassport: {
        side: "front" | "back";
        file: File;
    } | null;

}>();

const isMobile = ref(false);

onMounted(() => {
    isMobile.value =
        /Android|iPhone|iPad|iPod|Opera Mini|IEMobile|Mobile/i.test(
            navigator.userAgent
        );
});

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

    await handlePassportFile(type,file);

    target.value = "";
    
};

watch(

    () => props.scannedPassport,

    async value => {

        if (!value) {

            return;

        }

        await handlePassportFile(

            value.side,

            value.file

        );

        emit("scannerProcessed");

    }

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

<style scoped>


</style>
