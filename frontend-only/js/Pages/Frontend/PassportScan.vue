<template>

    <Head title="Scan Your Passport" />

    <Toast group="br" position="bottom-center" />

    <div class="scan-page">

        <div class="scan-brand">
            <i class="pi pi-shield"></i>
            <span>Passport Verification</span>
        </div>

        <!-- Session no longer usable -->
        <div v-if="!valid" class="scan-card scan-card--center">
            <i class="pi pi-times-circle scan-icon scan-icon--bad"></i>
            <h1 class="scan-title">Link Expired</h1>
            <p class="scan-sub">
                This scan link has expired. Please go back to your computer and
                generate a new QR code.
            </p>
        </div>

        <!-- Both sides delivered -->
        <div v-else-if="allDone" class="scan-card scan-card--center">
            <i class="pi pi-check-circle scan-icon scan-icon--good"></i>
            <h1 class="scan-title">All Done</h1>
            <p class="scan-sub">
                Both pages have been sent to your computer. You can put your phone
                down and continue the application there.
            </p>
        </div>

        <!-- Capture flow -->
        <div v-else class="scan-card">

            <h1 class="scan-title">Scan Your Passport</h1>
            <p class="scan-sub">
                Capture the front page first, then the back. Keep all four corners
                inside the frame.
            </p>

            <div class="scan-steps">

                <div class="scan-step" :class="{ 'scan-step--done': frontDone, 'scan-step--active': !frontDone }">
                    <i :class="frontDone ? 'pi pi-check' : 'pi pi-circle'"></i>
                    Front page
                </div>

                <div class="scan-step" :class="{ 'scan-step--done': backDone, 'scan-step--active': frontDone && !backDone }">
                    <i :class="backDone ? 'pi pi-check' : 'pi pi-circle'"></i>
                    Back page
                </div>

            </div>

            <p class="scan-current">
                Now capture the <strong>{{ currentSide }}</strong> page
            </p>

            <div class="scan-actions">

                <Button
                    class="scan-btn"
                    icon="pi pi-camera"
                    :label="`Scan ${currentSide} page`"
                    severity="contrast"
                    :loading="busy"
                    @click="openScanner"
                />

                <div class="scan-or"><span>or</span></div>

                <Button
                    class="scan-btn"
                    icon="pi pi-image"
                    label="Upload from gallery"
                    severity="secondary"
                    outlined
                    :disabled="busy"
                    @click="fileInput?.click()"
                />

                <input
                    ref="fileInput"
                    type="file"
                    accept="image/*"
                    class="hidden-input"
                    @change="onFilePicked"
                />

            </div>

            <p v-if="busy" class="scan-busy">
                <i class="pi pi-spin pi-spinner"></i>
                Checking your passport…
            </p>

            <ul class="scan-tips">
                <li>Use good lighting, avoid glare</li>
                <li>Place the passport on a flat, dark surface</li>
                <li>Make sure the text is sharp and readable</li>
            </ul>

        </div>

    </div>

    <PassportScanner
        v-model="scannerOpen"
        :scan-type="currentSide"
        @captured="onCaptured"
    />

    <PassportCrop
        v-model="cropOpen"
        :src="cropSrc"
        :side="currentSide"
        :detected-corners="detectedCorners"
        :detection-width="detectionWidth"
        :detection-height="detectionHeight"
        @confirmed="onCropConfirmed"
        @retake="onCropRetake"
    />

</template>

<script setup lang="ts">

import axios from "axios";
import { Head } from "@inertiajs/vue3";
import { useToast } from "primevue";
import { computed, ref } from "vue";

import PassportScanner from "../Components/Frontend/Visa-from/PassportScanner.vue";
import PassportCrop from "../Components/Frontend/Visa-from/PassportCrop.vue";
import type { Point } from "../Components/Frontend/Visa-from/utils/perspective.ts";

const props = defineProps<{
    token: string;
    valid: boolean;
}>();

const toast = useToast();

const fileInput = ref<HTMLInputElement | null>(null);

const frontDone = ref(false);
const backDone = ref(false);
const busy = ref(false);

const scannerOpen = ref(false);
const cropOpen = ref(false);
const cropSrc = ref<string | null>(null);
const cropFromCamera = ref(true);
const detectedCorners = ref<Point[]>();

const currentSide = computed<"front" | "back">(
    () => (frontDone.value ? "back" : "front")
);

const allDone = computed(() => frontDone.value && backDone.value);

function notify(severity: "success" | "error" | "warn", summary: string, detail: string) {
    toast.add({ severity, summary, detail, group: "br", life: 4000 });
}

function openScanner() {
    cropFromCamera.value = true;
    scannerOpen.value = true;
}

const detectionWidth = ref(0);
const detectionHeight = ref(0);

function onCaptured(data: {
    side: "front" | "back";
    file: File;
    corners?: Point[];
    detectionWidth?: number;
    detectionHeight?: number;
}) {

    scannerOpen.value = false;
    cropFromCamera.value = true;

    detectedCorners.value = data.corners;
    detectionWidth.value = data.detectionWidth ?? 0;
    detectionHeight.value = data.detectionHeight ?? 0;

    showCrop(data.file);
}

function onFilePicked(event: Event) {

    const target = event.target as HTMLInputElement;
    const file = target.files?.[0];

    target.value = "";

    if (!file) {
        return;
    }

    if (!file.type.startsWith("image/")) {
        notify("error", "Invalid File", "Please choose an image file.");
        return;
    }

    cropFromCamera.value = false;

    showCrop(file);

}

function showCrop(file: File) {

    const reader = new FileReader();

    reader.onload = () => {
        cropSrc.value = reader.result as string;
        cropOpen.value = true;
    };

    reader.readAsDataURL(file);

}

function onCropRetake() {

    cropOpen.value = false;
    cropSrc.value = null;

    if (cropFromCamera.value) {
        scannerOpen.value = true;
    }

}

async function onCropConfirmed(data: { side: "front" | "back"; file: File }) {

    cropOpen.value = false;

    busy.value = true;

    try {

        const mrz = data.side === "front"
            ? await validateFront(data.file)
            : await validateBack(data.file);

        await uploadSide(data.side, data.file, mrz);

        if (data.side === "front") {
            frontDone.value = true;
            notify("success", "Front Page Saved", "Now capture the back page.");
        } else {
            backDone.value = true;
            notify("success", "Back Page Saved", "Both pages sent to your computer.");
        }

    } catch (e: any) {

        notify("error", "Could Not Verify", e?.message || "Please retake the photo and try again.");

    } finally {

        busy.value = false;

    }

}

/**
 * Front page goes through the same MRZ check the desktop flow uses.
 */
async function validateFront(file: File) {

    const form = new FormData();
    form.append("passport_image", file, "passport_front.jpg");

    const { data } = await axios.post("/api/passport/validate", form, {
        validateStatus: () => true,
    });

    if (!data?.success) {
        throw new Error(data?.message || "Passport front could not be read.");
    }

    const mrz = data.mrz_data ?? {};

    const number = mrz.passport_number || mrz.passport_no || mrz.document_number || mrz.card_no || "";

    localStorage.setItem("passportNumber", String(number));

    return mrz;

}

async function validateBack(file: File) {

    const form = new FormData();
    form.append("passport_back", file, "passport_back.jpg");
    form.append("front_passport_number", localStorage.getItem("passportNumber") || "");

    const { data } = await axios.post("/api/passport/validate-back", form, {
        validateStatus: () => true,
    });

    if (!data?.success) {
        throw new Error(data?.message || "Passport back could not be read.");
    }

    return null;

}

/**
 * Hand the verified image to the session the desktop is polling.
 */
async function uploadSide(
    side: "front" | "back",
    file: File,
    mrz: Record<string, any> | null
) {

    const form = new FormData();

    form.append("side", side);
    form.append("image", file, `${side}.jpg`);

    if (mrz) {
        Object.entries(mrz).forEach(([key, value]) => {
            form.append(
                `mrz_data[${key}]`,
                value === null || value === undefined
                    ? ""
                    : typeof value === "object"
                        ? JSON.stringify(value)
                        : String(value)
            );
        });
    }

    const { data, status } = await axios.post(
        `/passport-session/${props.token}/upload`,
        form,
        { validateStatus: () => true }
    );

    if (status >= 400) {
        throw new Error(data?.message || "Could not send the image to your computer.");
    }

}

</script>

<style scoped>

.scan-page {
    min-height: 100vh;
    background: #f8fafc;
    padding: 20px 16px 40px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 18px;
}

.scan-brand {
    display: flex;
    align-items: center;
    gap: 8px;
    font-weight: 700;
    color: #0f172a;
}

.scan-card {
    width: 100%;
    max-width: 460px;
    background: #ffffff;
    border: 1px solid #e2e8f0;
    border-radius: 16px;
    padding: 24px;
}

.scan-card--center {
    text-align: center;
}

.scan-icon {
    font-size: 46px;
    margin-bottom: 12px;
}

.scan-icon--good {
    color: #0f9d58;
}

.scan-icon--bad {
    color: #ef4444;
}

.scan-title {
    font-size: 20px;
    font-weight: 700;
    color: #0f172a;
    margin: 0 0 6px;
}

.scan-sub {
    font-size: 13px;
    color: #64748b;
    margin: 0 0 18px;
}

.scan-steps {
    display: flex;
    gap: 10px;
    margin-bottom: 16px;
}

.scan-step {
    flex: 1;
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 12px;
    font-weight: 600;
    color: #94a3b8;
    border: 1px solid #e2e8f0;
    border-radius: 10px;
    padding: 10px;
}

.scan-step--active {
    color: #0f172a;
    border-color: #0f172a;
}

.scan-step--done {
    color: #0f9d58;
    border-color: rgba(15, 157, 88, 0.4);
    background: rgba(15, 157, 88, 0.06);
}

.scan-current {
    font-size: 13px;
    color: #475569;
    margin: 0 0 12px;
}

.scan-actions {
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.scan-btn {
    width: 100%;
}

.scan-or {
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 11px;
    color: #94a3b8;
    text-transform: uppercase;
    letter-spacing: 0.08em;
}

.hidden-input {
    display: none;
}

.scan-busy {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 13px;
    color: #475569;
    margin: 14px 0 0;
}

.scan-tips {
    margin: 18px 0 0;
    padding-left: 18px;
    color: #64748b;
    font-size: 12px;
    display: flex;
    flex-direction: column;
    gap: 4px;
}

</style>
