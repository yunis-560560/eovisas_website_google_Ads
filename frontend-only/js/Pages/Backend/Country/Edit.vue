<template>

    <Head>
        <title>
            Edit Country - {{ AppName }}
        </title>
    </Head>

    <div class="container mx-auto">
        <div class="flex">
            <h1 class="text-2xl font-bold mb-4">
                Edit {{ country.name }}
            </h1>
            <div class="ms-auto">
                <Link :href="countryUrl.url()">
                <button class="bg-blue-500 text-white px-4 py-2 rounded">
                    Back
                </button>
                </Link>
            </div>
        </div>
        <div class="card px-5 shadow-lg py-5 rounded-lg">
            <Basic :country="country" :appName="AppName" />
        </div>
        <div class="card px-5 shadow-lg mt-5 py-5 rounded-lg">
            <Evisas :country="country" :appName="AppName" />
        </div>
        <div class="card px-5 shadow-lg mt-5 py-5 rounded-lg">
            <Hero :country="country" :appName="AppName" />
        </div>
        <div class="card px-5 shadow-lg mt-5 py-5 rounded-lg">
            <HowItWork :country="country" :appName="AppName" />
        </div>
        <div class="card px-5 shadow-lg mt-5 py-5 rounded-lg">
            <WhyChooseUs :country="country" :appName="AppName" />
        </div>
        <div class="card px-5 shadow-lg mt-5 py-5 rounded-lg">
            <Testimonial :country="country" :appName="AppName" />
        </div>
        
    </div>

</template>
<script setup lang="ts">
import AppLayout from '@/Layouts/AppLayout.vue';
import { Head, Link, usePage } from '@inertiajs/vue3';
import countryUrl from '../../../routes/admin/country';
import { computed } from 'vue';
import Basic from './Form/Basic.vue';
import Hero from './Form/Hero.vue';
import HowItWork from './Form/HowItWork.vue';
import WhyChooseUs from './Form/WhyChooseUs.vue';
import Testimonial from './Form/Testimonial.vue';
import Evisas from './Form/Evisas.vue';
const { props } = usePage();
const AppName = computed(() => props.appName as string);
const country = computed(() => props.country as any);
defineOptions({
    layout: AppLayout,
})

</script>
