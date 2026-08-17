<template>
    <Head>
        <title>{{ country.seo_title }}</title>
    </Head>
    <div class="container mx-auto mt-5 lg:px-7.5 px-2 lg:pt-5 lg:pb-10 mb-10">
        <!-- Hero Section -->
        <Hero :country="country" v-if="country.hero" />
        
        <!-- Travelling Section -->
        <div class="mt-10 lg:mt-20 mb-5 text-center px-4" v-if="country.travelling_title">
            <h2 class="text-xl lg:text-2xl font-semibold mb-4">{{ country.travelling_title }}</h2>
            <p class="text-gray-500 text-sm lg:text-base max-w-2xl mx-auto leading-relaxed">{{ country.travelling_description }}</p>
        </div>

        <!-- Visa Type -->
        <Visa-Type ref="visaTypeRef" :country="country" v-if="country.visa_types" />
        <!-- How it works -->
        <How-It-Works v-if="country.how_it_work" :country="country" @open-inquiry="() => visaTypeRef?.openInquiryForm()" />
        <!-- Why Choose Us section -->
        <Why-Choose-Us v-if="country.why_choose_us" :country="country" />
        <!-- Testimonials -->
        <Testimonials v-if="country.testimonial" :country="country" />
    </div>
</template>
<script setup lang="ts">
import Hero from '../Components/Frontend/Country/Hero.vue';
import WhyChooseUs from '../Components/Frontend/Country/Why-Choose-Us.vue';
import Testimonials from '../Components/Frontend/Country/Testimonials.vue';
import VisaType from '../Components/Frontend/Country/Visa-Type.vue';
import HowItWorks from '../Components/Frontend/Country/How-It-Works.vue';
import { usePage, Head } from '@inertiajs/vue3';
import FrontLayout from '@/Layouts/FrontLayout.vue';
import { computed, ref } from 'vue';
const { props } = usePage();

const visaTypeRef = ref<any>(null);

const country = computed(() => {
    return props.country as any;
});
defineOptions({
    layout: FrontLayout,
});
</script>
