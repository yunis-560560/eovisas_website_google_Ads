<template>
    <div class="container mx-auto mb-20">
        <!-- Custom Navbar -->
        <nav class="fixed top-0 left-0 w-full z-50 bg-white shadow flex items-center justify-between px-2 lg:px-7.5 py-3">
            <!-- <div class="cursor-pointer text-2xl font-semibold" @click="goHome">Explore Overseas</div> -->
            <!-- Desktop Logo -->
            <div class="hidden lg:block">
                <Link :href="home.url()" class="hidden lg:block">
                    <img src="https://eovisas.com/public-assets/images/logo.png" alt="Header Logo" class="logo-main cursor-pointer" />
                </Link>
            </div>

            <!-- Mobile Logo -->
            <div class="block lg:hidden">
                <Link :href="home.url()" class="block lg:hidden">
                    <img src="https://eovisas.com/public-assets/images/logo.png" alt="Header Logo" class="h-8 cursor-pointer" />
                </Link>
            </div>

            <!-- Desktop Menu -->
            <div class="hidden lg:flex gap-4 items-center">
                <Menu :isMobile="false" />
                <NotificationBell />
            </div>

            <!-- Mobile Hamburger -->
            <div class="lg:hidden flex items-center gap-2">
                <NotificationBell />
                <Button icon="pi pi-bars" class="p-button-text" @click="visible = true" />
            </div>
        </nav>

        <!-- Drawer for Mobile -->
        <div class="card flex justify-center">
            <Drawer v-model:visible="visible" header="Explore Overseas">
                <Menu :isMobile="true" />
            </Drawer>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, computed } from "vue";
import Menu from "./Menu.vue";
import NotificationBell from "../NotificationBell.vue";
import Button from 'primevue/button';
import Drawer from 'primevue/drawer';
import { router } from '@inertiajs/vue3';
import { usePage } from '@inertiajs/vue3';

import home from '../../../routes/home';
import { Link } from '@inertiajs/vue3';

const headerLogo = computed(() => usePage().props.headerLogo);
const footerLogo = computed(() => usePage().props.footerLogo);

const visible = ref(false);

function goHome() {
    router.visit('/');
}
</script>

<style scoped>
.p-button-text {
    color: #ffcb2d;
}

.p-button-text:hover {
    color: #ffcb2d !important;
    background-color: #cacaca1a !important;
}
.logo-main{
    height:60px;
}
</style>
