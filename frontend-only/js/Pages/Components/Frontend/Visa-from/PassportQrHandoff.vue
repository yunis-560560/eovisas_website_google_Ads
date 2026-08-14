<template>

    <div class="qr-handoff">

        <div class="qr-eyebrow">
            <i class="pi pi-qrcode"></i>
            Scan QR Code
        </div>

        <h3 class="qr-title">Continue on Your Mobile Device</h3>

        <p class="qr-sub">
            Point your phone's camera at the QR code to scan your passport there.
            The photos come back to this screen automatically.
        </p>

        <div class="qr-body">

            <div v-if="error" class="qr-message">
                <p class="qr-message-text">{{ error }}</p>
                <Button
                    label="Generate new code"
                    icon="pi pi-refresh"
                    size="small"
                    severity="contrast"
                    :loading="creating"
                    @click="start"
                />
            </div>

            <div v-else-if="status === 'completed'" class="qr-message qr-message--done">
                <i class="pi pi-check-circle qr-done-icon"></i>
                <p class="qr-message-text">Passport received from your phone.</p>
            </div>

            <template v-else>

                <div class="qr-frame">
                    <canvas ref="qrCanvas"></canvas>
                    <div v-if="creating" class="qr-loading">
                        <i class="pi pi-spin pi-spinner"></i>
                    </div>
                </div>

                <p v-if="status === 'scanning'" class="qr-status qr-status--live">
                    <i class="pi pi-spin pi-spinner"></i>
                    Phone connected — waiting for both pages…
                </p>

                <p v-else class="qr-status">
                    <i class="pi pi-clock"></i>
                    Expires in <strong>{{ countdownLabel }}</strong>
                </p>

            </template>

        </div>

        <ol class="qr-steps">
            <li><span>1</span> Open the camera app on your phone</li>
            <li><span>2</span> Point it at the QR code above</li>
            <li><span>3</span> Scan the front and back pages</li>
        </ol>

    </div>

</template>

<script setup lang="ts">

import axios from "axios";
import QRCode from "qrcode";
import { nextTick, onMounted, onUnmounted, ref } from "vue";

const emit = defineEmits<{
    (e: "completed", data: {
        front: string | null;
        back: string | null;
        mrz_data: Record<string, any> | null;
    }): void;
}>();

const qrCanvas = ref<HTMLCanvasElement | null>(null);

const token = ref<string | null>(null);
const status = ref<"pending" | "scanning" | "completed">("pending");
const creating = ref(false);
const error = ref<string | null>(null);
const secondsLeft = ref(0);

let pollTimer: ReturnType<typeof setInterval> | null = null;
let countdownTimer: ReturnType<typeof setInterval> | null = null;

const countdownLabel = ref("15:00");

function formatCountdown(seconds: number) {

    const safe = Math.max(seconds, 0);
    const minutes = Math.floor(safe / 60);
    const rest = safe % 60;

    return `${String(minutes).padStart(2, "0")}:${String(rest).padStart(2, "0")}`;

}

function stopTimers() {

    if (pollTimer) {
        clearInterval(pollTimer);
        pollTimer = null;
    }

    if (countdownTimer) {
        clearInterval(countdownTimer);
        countdownTimer = null;
    }

}

async function start() {

    stopTimers();

    creating.value = true;
    error.value = null;
    status.value = "pending";

    try {

        const { data } = await axios.post("/passport-session");

        token.value = data.token;
        secondsLeft.value = data.expires_in;
        countdownLabel.value = formatCountdown(data.expires_in);

        // Canvas only exists once the error/done state is gone
        await nextTick();

        if (qrCanvas.value) {
            await QRCode.toCanvas(qrCanvas.value, data.scan_url, {
                width: 190,
                margin: 1,
                color: { dark: "#0f172a", light: "#ffffff" },
            });
        }

        countdownTimer = setInterval(() => {

            secondsLeft.value -= 1;
            countdownLabel.value = formatCountdown(secondsLeft.value);

            if (secondsLeft.value <= 0) {
                stopTimers();
                error.value = "This QR code has expired.";
            }

        }, 1000);

        pollTimer = setInterval(poll, 3000);

    } catch (e) {

        console.error("Could not start a passport scan session:", e);

        error.value = "Could not create a QR code. Please try again.";

    } finally {

        creating.value = false;

    }

}

async function poll() {

    if (!token.value) {
        return;
    }

    try {

        const { data } = await axios.get(`/passport-session/${token.value}/poll`);

        if (data.status === "expired" || data.status === "missing") {
            stopTimers();
            error.value = "This QR code has expired.";
            return;
        }

        status.value = data.status;

        if (data.status === "completed") {

            stopTimers();

            emit("completed", {
                front: data.front ?? null,
                back: data.back ?? null,
                mrz_data: data.mrz_data ?? null,
            });

        }

    } catch (e) {
        // A dropped poll is not fatal — the next tick tries again
        console.error("Passport session poll failed:", e);
    }

}

onMounted(start);

onUnmounted(stopTimers);

</script>

<style scoped>

.qr-handoff {
    border: 1px solid #e2e8f0;
    border-radius: 14px;
    padding: 22px;
    background: #ffffff;
    max-width: 380px;
    width: 100%;
}

.qr-eyebrow {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: #64748b;
}

.qr-title {
    font-size: 18px;
    font-weight: 700;
    margin: 10px 0 4px;
    color: #0f172a;
}

.qr-sub {
    font-size: 13px;
    color: #64748b;
    margin: 0 0 16px;
}

.qr-body {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
    min-height: 200px;
    justify-content: center;
}

.qr-frame {
    position: relative;
    padding: 10px;
    border: 1px solid #e2e8f0;
    border-radius: 12px;
    line-height: 0;
}

.qr-loading {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(255, 255, 255, 0.85);
    border-radius: 12px;
    color: #64748b;
}

.qr-status {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 12px;
    color: #64748b;
    margin: 0;
}

.qr-status--live {
    color: #0f9d58;
    font-weight: 600;
}

.qr-message {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
    text-align: center;
}

.qr-message-text {
    font-size: 13px;
    color: #64748b;
    margin: 0;
}

.qr-message--done .qr-message-text {
    color: #0f9d58;
    font-weight: 600;
}

.qr-done-icon {
    font-size: 34px;
    color: #0f9d58;
}

.qr-steps {
    list-style: none;
    margin: 16px 0 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 8px;
}

.qr-steps li {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 12px;
    color: #475569;
}

.qr-steps span {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: #f1f5f9;
    font-size: 11px;
    font-weight: 700;
    color: #0f172a;
    flex-shrink: 0;
}

</style>
