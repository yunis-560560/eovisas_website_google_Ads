<template>
    <div class="mt-10 lg:mt-20">
        <h2 class="text-3xl font-semibold text-center mb-6" v-if="WhyChooseUs.heading"
            v-html="WhyChooseUs.heading">
        </h2>
        <div class="flex flex-col lg:flex-row items-center gap-10">
            <!-- Left Section -->
            <div class="lg:w-1/2 relative">
                <div class="relative">
                    <img  alt="Why Choose Us" :src="WhyChooseUs.image ? WhyChooseUs.image : 'https://eovisas.com/public-assets/images/why-choose-us.svg'"
                        class="w-full rounded-lg" />
                    <div
                        class="lg:absolute lg:mt-0 mt-5 bottom-30 hidden  -right-10 bg-black text-center lg:flex gap-2 items-center text-white px-6 py-4 rounded-lg">
                        <span class="text-2xl font-bold">
                            {{ WhyChooseUs.year_of_experience }}
                        </span>
                        <br>
                        <span class="text-sm">Years Of <br> Trusted Support</span>
                    </div>
                    <div class="absolute mt-5 right-2 -bottom-5 bg-black text-center text-sm lg:hidden flex gap-2 items-center text-white px-3 py-2 rounded-lg">
                        <span class="text-2xl font-bold">
                            {{ WhyChooseUs.year_of_experience }}
                        </span>
                        <br>
                        <span class="text-sm">Years Of <br> Trusted Support</span>
                    </div>
                </div>
            </div>
            <!-- Right Section -->
            <div class="lg:w-1/2">
                <h3 class="text-2xl font-semibold mb-4" v-if="WhyChooseUs.subheading" v-html="WhyChooseUs.subheading"></h3>
                <ul class="space-y-4">
                    <li class="flex items-start gap-4" v-for="(step, index) in WhyChooseUs.steps" :key="index">
                        <span class="text-black">
                            <i class="pi pi-check-circle text-xl"></i>
                        </span>
                        <div>
                            <h4 class="text-lg font-semibold" v-html="step.title"></h4>
                            <p class="text-gray-600" v-html="step.description"></p>
                        </div>
                    </li>
                </ul>
                <div class="mt-6 flex items-center lg:flex-row flex-col-reverse gap-4">
                    <a target="_blank" :href="WhyChooseUs.btn_link" class="bg-black text-white px-6 py-3 cursor-pointer rounded-3xl text-lg" v-if="WhyChooseUs.btn_text" v-html="WhyChooseUs.btn_text"></a>
                    <div class="flex items-center gap-3 cursor-pointer" v-if="WhyChooseUs.phone_number">
                        <a :href="`tel:${WhyChooseUs.phone_number}`"><i class="pi pi-phone text-xl text-white bg-black rounded-full p-4"></i></a>
                        <span class="text-md text-black">
                            Need help ?
                            <br>
                            9515813111
                        </span>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { Link } from '@inertiajs/vue3';
const props = defineProps({
    country: {
        type: Object,
        required: true,
    },
});
const countryData = computed(() => props.country);
const WhyChooseUs = computed(() => {
    return countryData.value.why_choose_us;
});
</script>
