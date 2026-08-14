<template>
    <div class="max-w-6xl mx-auto p-6">
        <!-- Profile Upload -->
        <div v-if="requiredDocuments.includes('profile')" class="mb-10">
            <div v-if="!checking" class="flex flex-col items-center px-4 text-center">
                <h3 class="mb-4 text-lg sm:text-xl font-semibold text-gray-800">
                    {{ previewUrl ? 'Your Uploaded Photo' : 'Sample Photo' }}
                </h3>

                <div class="relative w-40 h-40 sm:w-60 sm:h-60 rounded-full overflow-hidden shadow-md border">
                    <img :src="previewUrl || 'https://eovisas.com/public-assets/images/profile.png'" class="object-cover w-full h-full" />
                    <template v-if="!previewUrl">
                        <div class="absolute top-[30%] left-0 w-full h-0.5 bg-white"></div>
                        <div class="absolute top-[50%] left-0 w-full h-0.5 bg-white"></div>
                        <div class="absolute left-[40%] bottom-0 h-1/2 w-0.5 bg-white"></div>
                        <div class="absolute right-[40%] bottom-0 h-1/2 w-0.5 bg-white"></div>
                    </template>
                </div>

                <div class="mt-6 w-full flex justify-center">
                    <input ref="profile" type="file" accept="image/*" @change="handleImageUpload" class="hidden" />
                    <Button label="Upload Photo" icon="pi pi-upload" iconPos="right" severity="contrast"
                        class="px-6 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition"
                        :disabled="checking" @click="triggerInput('profile')" />
                </div>
            </div>

            <div v-else class="flex flex-col items-center justify-center px-4 text-center">
                <Skeleton shape="circle" size="12rem" class="mb-4" />
                <p class="mt-4 text-sm text-gray-500">Validating your image...</p>
            </div>
        </div>

        <!-- Passport Upload -->
        <div v-if="
            requiredDocuments.includes('passportFront') ||
            requiredDocuments.includes('passportBack')
        " class="mb-12 pt-10">
            <div class="flex flex-col md:flex-row items-center justify-center gap-8 mb-5">
                <!-- Front -->
                <div v-if="requiredDocuments.includes('passportFront')"
                    class="w-72 border rounded-xl p-4 bg-white shadow-md">
                    <template v-if="validatingFront">
                        <Skeleton height="192px" class="w-full rounded-md mb-4" />
                        <Skeleton height="40px" class="w-full mb-2" />
                    </template>
                    <template v-else>
                        <img :src="passportFrontPreview || 'https://eovisas.com/public-assets/images/passportfront.png'"
                            class="w-full rounded-md mb-4 max-h-48 object-contain border" />
                        <input ref="passportFront" type="file" accept="image/*"
                            @change="(e) => handleImageUpload1('front', e)" class="hidden" />
                        <Button
                            class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md w-full transition"
                            @click="triggerInput('passportFront')"
                            severity="contrast"
                        >
                            Upload from device
                        </Button>
                    </template>
                </div>

                <!-- Back -->
                <div v-if="requiredDocuments.includes('passportBack')"
                    class="w-72 border rounded-xl p-4 bg-white shadow-md">
                    <img :src="passportBackPreview || 'https://eovisas.com/public-assets/images/passportback.png'"
                        class="w-full rounded-md mb-4 max-h-48 object-contain border" />
                    <input ref="passportBack" type="file" accept="image/*"
                        @change="(e) => handleImageUpload1('back', e)" class="hidden" />
                    <Button
                        class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md w-full transition"
                        @click="triggerInput('passportBack')"
                        severity="contrast"
                    >
                        Upload from device
                    </Button>
                </div>
            </div>
            <p class="text-sm text-gray-500 text-center">
                Supported files: PNG, JPG, JPEG
            </p>
        </div>

        <!-- Other Document Uploads -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div v-for="doc in requiredDocuments.filter((d) =>
                [
                    'ssc_inter_pdf',
                    'bachelors_memos_cmm_pc_od_pdf',
                    'passport_pdf',
                    'resume_pdf',
                    'lors_pdf',
                    'sop_pdf',
                    'english_proficiency_pdf'
                ].includes(d)
            )" :key="doc" class="bg-white p-5 rounded-lg shadow-md">
                <label :for="doc" class="block font-semibold mb-3 text-gray-700 capitalize">
                    {{
                        {
                            ssc_inter_pdf: 'SSC & Inter (One PDF)',
                            bachelors_memos_cmm_pc_od_pdf:
                                'Bachelors Memos, CMM, PC, OD (One PDF)',
                            passport_pdf: 'Scanned Passport Copy (PDF)',
                            resume_pdf: 'Updated Resume (PDF)',
                            lors_pdf: 'LORs (3 in One PDF)',
                            sop_pdf: 'SOP (With University & Program Name)',
                            english_proficiency_pdf: 'English Proficiency Score Cards (PDF)'
                    }[doc]
                    }}
                </label>
                <div class="flex flex-col sm:flex-row items-center gap-4 bg-gray-50 rounded-md p-4 border text-ellipsis">
                    <FileUpload :ref="doc" :id="doc" mode="basic" accept="application/pdf" customUpload :auto="false"
                        chooseLabel="Upload PDF" @select="(e) => handlePdfUpload(doc, e)" class="w-full sm:w-auto" />
                </div>
                <p class="mt-2 text-xs text-gray-500">
                    Supported file: PDF, max 2MB
                </p>
            </div>
        </div>

        <!-- Final Submit -->
        <div class="flex justify-end mt-10">
            <Button class="px-6 py-2 rounded-lg shadow transition"
                @click="submitForm" severity="contrast">
                Final Submit
            </Button>
        </div>
    </div>
</template>


<script setup>
import { computed, ref } from 'vue'
import * as faceapi from 'face-api.js'
import { useToast } from 'primevue/usetoast'
import { useForm, usePage } from '@inertiajs/vue3'
import validatePassport from '../../../../routes/passport/validate'
import validatePassportBack from '../../../../routes/passport/validateBack'
import courseApplication from '../../../../routes/course/application/upload'


const toast = useToast()

// Refs
const profile = ref(null)
const passportFront = ref(null)
const passportBack = ref(null)

function handlePdfUpload(doc, event) {
    const file = event.files?.[0] || null
    if (!file) return

    // Validate size (2MB max)
    if (file.size > 2 * 1024 * 1024) {
        toast.add({
            severity: 'error',
            summary: 'File Too Large',
            detail: 'PDF must be under 2MB.',
            life: 3000,
            group: 'br'
        })
        return
    }

    // Save file into form so it goes to backend
    form[doc] = file

    toast.add({
        severity: 'success',
        summary: 'Uploaded',
        detail: `${file.name} selected.`,
        life: 3000,
        group: 'br'
    })
}


// Previews
const previewUrl = ref('')
const passportFrontPreview = ref('')
const passportBackPreview = ref('')

// State
const checking = ref(false)
const validatingFront = ref(false)
const form = useForm({
    photo: null,
    passport_front: null,
    passport_back: null,
    ssc_inter_pdf: null,
    bachelors_memos_cmm_pc_od_pdf: null,
    passport_pdf: null,
    resume_pdf: null,
    lors_pdf: null,
    sop_pdf: null,
    english_proficiency_pdf: null,
})

// Required docs (replace this with props if needed)
const requiredDocuments = computed(() => {
    return usePage().props.documents || ['profile', 'passportFront', 'passportBack']
});
const application = computed(() => usePage().props.application || null);

function triggerInput(type) {
    const el = {
        profile: profile.value,
        passportFront: passportFront.value,
        passportBack: passportBack.value,
    }[type]
    if (el && typeof el.click === 'function') el.click()
}

async function imagevalidation(file, maxSizeMB = 1) {
    return file && file.type.startsWith('image/') && file.size <= maxSizeMB * 1024 * 1024
}

function resetUpload() {
    previewUrl.value = ''
    form.photo = null
    checking.value = false
}

const nextstep = ref(false);

// Handle profile photo upload
async function handleImageUpload(event) {
    const file = event.target.files[0]
    if (!file || !(await imagevalidation(file))) {
        toast.add({ severity: 'error', summary: 'Invalid File', detail: 'Only images under 1MB allowed.', life: 3000, group: 'br' })
        return
    }

    checking.value = true
    try {
        await faceapi.nets.ssdMobilenetv1.loadFromUri('/face-api.js-models-master/ssd_mobilenetv1/')
        const reader = new FileReader()
        reader.onload = async () => {
            const base64 = reader.result
            const img = new Image()
            img.src = base64
            previewUrl.value = base64
            form.photo = file
            img.onload = async () => {
                const detections = await faceapi.detectAllFaces(img, new faceapi.SsdMobilenetv1Options({ minConfidence: 0.9 }))
                if (detections.length !== 1) {
                    toast.add({ severity: 'error', summary: 'Face Detection Error', detail: 'Only one face allowed.', life: 3000, group: 'br' })
                    resetUpload()
                    return
                }

                const dpi = 96
                const heightMM = (detections[0].box.height / dpi) * 25.4
                if (heightMM < 30) {
                    toast.add({ severity: 'error', summary: 'Face Too Small', detail: `Height: ${Math.round(heightMM)}mm`, life: 3000, group: 'br' })
                    resetUpload()
                    return
                }

                const canvas = document.createElement('canvas')
                canvas.width = img.width
                canvas.height = img.height
                const ctx = canvas.getContext('2d')
                ctx.drawImage(img, 0, 0)
                const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
                const gray = Array.from(imageData.data)
                    .filter((_, i) => i % 4 !== 3)
                    .reduce((acc, val, i) => {
                        if (i % 3 === 0) acc.push(0.299 * val)
                        else if (i % 3 === 1) acc[acc.length - 1] += 0.587 * val
                        else acc[acc.length - 1] += 0.114 * val
                        return acc
                    }, [])
                const mean = gray.reduce((a, b) => a + b, 0) / gray.length
                const variance = gray.reduce((a, b) => a + (b - mean) ** 2, 0) / gray.length
                if (variance < 80) {
                    toast.add({ severity: 'error', summary: 'Blurry Image', detail: 'Please upload a clearer photo.', life: 3000, group: 'br' })
                    resetUpload()
                    return
                }

                checking.value = false
            }
        }
        reader.readAsDataURL(file)
    } catch (e) {
        toast.add({ severity: 'error', summary: 'Processing Error', detail: 'Could not process image.', life: 3000, group: 'br' })
        resetUpload()
    }
}

// Handle passport images
async function handleImageUpload1(type, event) {
    const file = event.target.files[0]
    if (!file || !(await imagevalidation(file))) {
        toast.add({ severity: 'error', summary: 'Invalid File', detail: 'Please upload a valid image under 1MB.', life: 3000, group: 'br' })
        return
    }

    const reader = new FileReader()
    reader.onload = async () => {
        const base64 = reader.result

        if (type === 'front') {
            validatingFront.value = true
            try {
                const blob = new Blob([Uint8Array.from(atob(base64.split(',')[1]), c => c.charCodeAt(0))], { type: 'image/jpeg' })
                const formData = new FormData()
                formData.append('passport_image', blob, 'passport_front.jpg')

                const csrf = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content')
                const res = await fetch(validatePassport.url(), {
                    method: 'POST',
                    body: formData,
                    headers: { 'X-CSRF-TOKEN': csrf || '' },
                })
                const data = await res.json()

                if (!data.success) throw new Error(data.message || 'Validation failed.')
                passportFrontPreview.value = base64
                form.passport_front = file
                toast.add({ severity: 'success', summary: 'Validated', detail: 'Passport front validated.', life: 3000, group: 'br' })
            } catch (e) {
                toast.add({ severity: 'error', summary: 'Validation Failed', detail: String(e), life: 3000, group: 'br' })
                passportFrontPreview.value = ''
            } finally {
                validatingFront.value = false
            }
            } else {
                try {
                    const blob = new Blob(
                        [Uint8Array.from(atob(base64.split(',')[1]), c => c.charCodeAt(0))],
                        { type: 'image/jpeg' }
                    )

                    const formData = new FormData()
                    formData.append('passport_back', blob, 'passport_back.jpg')
                    nextstep.value = false;
                    const csrf = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content')
                    const res = await fetch(validatePassportBack.url(), {
                        method: 'POST',
                        body: formData,
                        headers: { 'X-CSRF-TOKEN': csrf || '' },
                    })

                    const data = await res.json()

                    if (!data.success) {
                        throw new Error(data.message || 'Validation failed')
                    }

                    passportBackPreview.value = base64
                    form.passport_back = file
                    nextstep.value = true;
                    toast.add({
                        severity: 'success',
                        summary: 'Validated',
                        detail: 'Passport back validated successfully.',
                        life: 3000,
                        group: 'br'
                    })
                    nextstep.value = true;


                } catch (e) {
                    toast.add({
                        severity: 'error',
                        summary: 'Validation Failed',
                        detail: String(e),
                        life: 3000,
                        group: 'br'
                    })

                    passportBackPreview.value = ''
                    form.passport_back = null
                }
            }
    }

    reader.readAsDataURL(file)
}

// Submit form
function submitForm() {
    if (!form.photo || !form.passport_front || !form.passport_back || !form.ssc_inter_pdf || !form.bachelors_memos_cmm_pc_od_pdf || !form.passport_pdf || !form.resume_pdf || !form.lors_pdf || !form.sop_pdf || !form.english_proficiency_pdf) {
        toast.add({ severity: 'error', summary: 'Missing Documents', detail: 'Please upload all required documents.', life: 3000, group: 'br' })
        return
    }

    form.post(courseApplication.url({
        token: application.value.application_token,
    }), {
        onSuccess: () => {
            toast.add({ severity: 'success', summary: 'Documents Submitted', detail: 'Your documents have been successfully submitted.', life: 3000, group: 'br' })
            resetUpload()
        },
        onError: (errors) => {
            toast.add({ severity: 'error', summary: 'Submission Failed', detail: errors.message || 'Please try again.', life: 3000, group: 'br' })
        },
    })
}
</script>
