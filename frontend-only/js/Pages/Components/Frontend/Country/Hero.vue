<template>
    <div class="flex flex-col lg:flex-row items-center gap-10">
        <!-- Left Section -->
        <div class="lg:w-1/2 text-center lg:text-left">
            <h1 class="text-4xl lg:text-6xl font-bold leading-tight mb-4" v-if="hero.heading" v-html="hero.heading">
            </h1>
            <p class="text-lg text-gray-600 mb-6" v-if="hero.paragraph" v-html="hero.paragraph">
            </p>
            <p class="text-gray-500 mt-4 lg:hidden mb-8" v-if="hero.subheading"
                v-html="hero.subheading">
            </p>
            <a href="#apply-now" class="bg-black text-white px-6 py-3 cursor-pointer rounded-lg text-lg inline-block mb-8" v-if="hero.btn_text"
                v-html="hero.btn_text">
            </a>
            
            <div class="text-left border border-gray-200 rounded-lg overflow-hidden shadow-sm lg:w-4/5 w-full mx-auto lg:mx-0" v-if="hero.required_documents?.length">
                <div class="bg-black text-white px-4 py-3 font-semibold flex items-center gap-2">
                    <i class="pi pi-file"></i> Required Documents
                </div>
                <ul class="bg-white p-4 space-y-2">
                    <li v-for="(doc, index) in hero.required_documents" :key="index" class="flex items-start gap-2 text-sm text-gray-700 font-semibold border-b border-gray-100 pb-2 last:border-0 last:pb-0">
                        <span class="text-black font-bold">✓</span> <span v-html="doc"></span>
                    </li>
                </ul>
            </div>

            <p class="text-gray-500 mt-4 hidden lg:block" v-if="hero.subheading"
                v-html="hero.subheading">
            </p>
        </div>

        <!-- Right Section -->
        <div class="lg:w-1/2 hidden lg:block" v-if="hero?.images?.length">
            <div class="relative overflow-hidden rounded-lg shadow-lg h-[350px]">
                <img
                    v-for="(img, index) in hero.images"
                    :key="index"
                    :src="img"
                    class="w-full h-full object-fill absolute top-0 left-0 transition-opacity duration-500"
                    :class="currentSlide === index ? 'opacity-100' : 'opacity-0'"
                />

                <button
                    @click="prevSlide"
                    class="absolute left-3 top-1/2 -translate-y-1/2 bg-black text-white px-2 py-1 rounded"
                >
                    ‹
                </button>

                <button
                    @click="nextSlide"
                    class="absolute right-3 top-1/2 -translate-y-1/2 bg-black text-white px-2 py-1 rounded"
                >
                    ›
                </button>

            </div>

        </div>
    </div>
</template>
<script setup lang="ts">
import { computed, ref } from 'vue';
import { Link } from '@inertiajs/vue3';
import { onMounted, onUnmounted } from 'vue';
const props = defineProps({
    country: {
        type: Object,
        required: true,
    },
});
const countryData = computed(() => props.country);
const hero = computed(() => {
    return countryData.value.hero || {};
});

const images = computed(() => {
    return countryData.value.hero?.images || [];
});

const currentSlide = ref(0);

const nextSlide = () => {
    if (!images.value.length) return;

    currentSlide.value =
        (currentSlide.value + 1) % images.value.length;
};

const prevSlide = () => {
    if (!images.value.length) return;

    currentSlide.value =
        (currentSlide.value - 1 + images.value.length) % images.value.length;
};

let interval: any;

onMounted(() => {
    interval = setInterval(() => {
        nextSlide();
    }, 3000);
});

onUnmounted(() => {
    clearInterval(interval);
});

</script>
