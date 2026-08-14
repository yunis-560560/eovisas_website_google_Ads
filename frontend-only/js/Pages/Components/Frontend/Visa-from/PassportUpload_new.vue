<template>

    <PassportButtons
        :scanned-passport="scannedPassport"
        @front="openFront"
        @back="openBack"
        @scannerProcessed="scannedPassport = null"
    />

    <PassportScanner
        v-model="scannerOpen"
        :scan-type="scanType"
        @captured="passportCaptured"
    />

</template>

<script setup lang="ts">

import { ref } from "vue";

import PassportButtons from "./PassportButtons.vue";
import PassportScanner from "./PassportScanner.vue";

const scannerOpen = ref(false);

const scanType = ref<"front" | "back">("front");

const scannedPassport = ref<{
    side: "front" | "back";
    file: File;
} | null>(null);


function openFront() {

    scanType.value = "front";

    scannerOpen.value = true;

}

function openBack() {
    if (localStorage.getItem('passportNumber') == '') {

        return;

    }

    scanType.value = "back";

    scannerOpen.value = true;

}

function passportCaptured(data: {
    side: "front" | "back";
    file: File;
}) {

    scannerOpen.value = false;

    scannedPassport.value = data;

}

</script>
