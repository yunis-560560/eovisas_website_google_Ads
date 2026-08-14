<template>
    <Header />
    <!-- Page Content -->
    <main class="fornt-app">
        <slot />
    </main>
    <Footer />
    <!-- Toast Container -->
    <Toast position="bottom-right" group="br" />
    <ScrollTop class="custom-scrolltop" :buttonProps="{ severity: 'contrast', raised: true, rounded: true }" />
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import { usePage } from '@inertiajs/vue3';
import { useToast } from 'primevue/usetoast';

import Header from '../Pages/Components/Frontend/Header-Front.vue';
import Footer from '../Pages/Components/Frontend/Footer-Front.vue';

const page = usePage();
const toast = useToast();

// Show PrimeVue toast
const showToast = (type: string, message: string) => {
    toast.add({
        severity: type,
        summary: type.charAt(0).toUpperCase() + type.slice(1),
        detail: message,
        group: 'br',
        life: 3000,
    });
};

// Watch for flash changes directly from usePage().props.flash
watch(
    () => page.props.flash,
    (newFlash: any) => {
        if (newFlash?.success) showToast('success', newFlash.success);
        if (newFlash?.error) showToast('error', newFlash.error);
        if (newFlash?.info) showToast('info', newFlash.info);
        if (newFlash?.warning) showToast('warn', newFlash.warning);
    },
    { immediate: true }
);
</script>

<style>
    .p-scrolltop {
        inset-block-end: 80px !important;
        inset-inline-end: 32px !important;
    }
</style>
