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
const HowItWorks = computed(() => {
    return countryData.value.how_it_work;
});

defineEmits(['open-inquiry']);
</script>


<template>
    <div class="mt-10 lg:mt-20">
        <h2 class="text-3xl font-semibold text-center mb-6" v-if="HowItWorks.heading" v-html="HowItWorks.heading">
        </h2>
        <p class="text-gray-600 text-lg text-center lg:w-2/3 mx-auto mb-10" v-if="HowItWorks.subheading" v-html="HowItWorks.subheading">
        </p>
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div class="bg-white shadow-lg border-black p-6 border" v-for="(step, index) in HowItWorks.steps" :key="index">
                <div class="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center mb-4">
                    0{{ index + 1 }}
                </div>
                <h3 class="text-xl font-semibold mb-2" v-html="step.title"></h3>
                <p class="text-gray-600" v-html="step.description"></p>
            </div>
        </div>
        <div class="text-center mt-10">
            <button class="bg-black text-white px-6 py-3 rounded-lg text-lg cursor-pointer" @click="$emit('open-inquiry')">
            Register now
            </button>
        </div>
    </div>
</template>
