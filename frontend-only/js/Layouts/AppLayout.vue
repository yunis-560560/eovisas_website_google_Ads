<template>
    <div class="flex h-screen">
        <!-- Sidebar -->
        <Sidebar :open="sidebarOpen" @close="sidebarOpen = false" />

        <!-- Main Content Area -->
        <div class="flex-1 flex flex-col overflow-hidden">
            <!-- Header -->
            <Header @toggle-sidebar="sidebarOpen = !sidebarOpen" />

            <!-- Page Content -->
            <main class="flex-1 overflow-y-auto p-4">
                <slot />
            </main>

            <!-- Footer -->
            <Toast position="bottom-right" group="br" />
        </div>
    </div>
    <!-- <Footer /> -->
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import { usePage } from '@inertiajs/vue3';
import { useToast } from 'primevue/usetoast';

import Sidebar from '../Pages/Components/Backend/SideBar.vue';
import Header from '../Pages/Components/Backend/Header.vue';
import Footer from '../Pages/Components/Backend/Footer.vue';

const page = usePage();
const toast = useToast();
const sidebarOpen = ref(false);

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
