
<template>
    <ScrollTop class="custom-scrolltop" :buttonProps="{ severity: 'contrast', raised: true, rounded: true }" />
    <Head>
        <title>Explore Overseas - Home</title>
        <meta name="description" content="Discover the best travel destinations and experiences with Explore Overseas." />
        <link rel="icon" href="/favicon.ico" />
    </Head>
    <div class="">
        <Hero :destinations="destinations"/>
        <HomeSlider :destinations="props.destinations"/>
        <Explore :destinations="destinations"/>
    </div>
</template>

<script lang="ts" setup>
import Header from '../Components/Frontend/Header-Front.vue';
import Footer from '../Components/Frontend/Footer-Front.vue';
import Hero from '../Components/Frontend/Home/Hero.vue';
import Explore from '../Components/Frontend/Home/Explore.vue';
import HomeSlider from '../Components/Frontend/Home/HomeSlider.vue';
import { usePage, Head } from '@inertiajs/vue3';
import { computed } from 'vue';

const redirectUrl = localStorage.getItem('redirect_after_login');

if (redirectUrl) {
    localStorage.removeItem('redirect_after_login');
    window.location.href = redirectUrl;
} 

const { props } = usePage();
const destinations = computed(() => props.destinations as any);
</script>

<style>
    .p-scrolltop {
        inset-block-end: 80px !important;
        inset-inline-end: 32px !important;
    }
</style>
