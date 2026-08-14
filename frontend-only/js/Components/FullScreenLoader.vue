<template>
    <div v-if="visible"
        class="fixed inset-0 z-99999 flex items-center justify-center bg-white/30 dark:bg-black/30 backdrop-blur-sm">
        <img :src="loaderGif" alt="Loading..." class="w-24 h-24 sm:w-40 sm:h-40 md:w-50 md:h-50" @load="onImageLoad" />
    </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount, computed } from 'vue';
import { router, usePage } from '@inertiajs/vue3';

const loaderGif = computed(() => usePage().props.loader as string);
const visible = ref(false);
const imageLoaded = ref(false);
const pendingHide = ref(false);
let autoHideTimeout: ReturnType<typeof setTimeout> | null = null;

// Store unsubscribe functions for router events
let unsubscribeStart: (() => void) | null = null;
let unsubscribeFinish: (() => void) | null = null;

const show = () => {
    visible.value = true;
    imageLoaded.value = false;
    pendingHide.value = false;

    // Set auto-hide timeout for 5 seconds
    if (autoHideTimeout) clearTimeout(autoHideTimeout);
    autoHideTimeout = setTimeout(() => {
        if (visible.value) {
            visible.value = false;
            pendingHide.value = false;
        }
    }, 5000);
};

const hide = () => {
    if (imageLoaded.value || pendingHide.value) {
        visible.value = false;
        pendingHide.value = false;
        if (autoHideTimeout) {
            clearTimeout(autoHideTimeout);
            autoHideTimeout = null;
        }
    } else {
        pendingHide.value = true;
    }
};

const onImageLoad = () => {
    imageLoaded.value = true;
    if (pendingHide.value) {
        hide();
    }
};

onMounted(() => {
    // Preload the loader GIF
    const preloadImage = new Image();
    preloadImage.src = loaderGif.value;

    // Register router events and store unsubscribe functions
    unsubscribeStart = router.on('start', show);
    unsubscribeFinish = router.on('finish', hide);
});

onBeforeUnmount(() => {
    // Cleanup router event listeners
    if (unsubscribeStart) unsubscribeStart();
    if (unsubscribeFinish) unsubscribeFinish();
    unsubscribeStart = null;
    unsubscribeFinish = null;

    // Cleanup timeout
    if (autoHideTimeout) {
        clearTimeout(autoHideTimeout);
        autoHideTimeout = null;
    }
    visible.value = false;
});
</script>
