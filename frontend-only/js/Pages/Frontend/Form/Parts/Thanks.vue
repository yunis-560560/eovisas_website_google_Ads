<template>
    <div class="flex flex-col items-center justify-center py-16 px-4 bg-white rounded-lg shadow-md">
        <svg class="w-16 h-16 text-green-500 mb-6" fill="none" stroke="currentColor" stroke-width="2"
            viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2" fill="none" />
            <path stroke-linecap="round" stroke-linejoin="round" d="M8 12l3 3 5-5" />
        </svg>
        <h2 class="text-2xl font-bold mb-2 text-center">Thank You for Your Application!</h2>
        <p class="text-gray-600 mb-4 text-center">
            Your application has been submitted successfully.
            <span v-if="application && application.application_token">
                <br>
                <span class="font-semibold">Reference No:</span> {{ application.application_token }}
            </span>
        </p>
        <p class="text-gray-500 text-center">
            We will review your submission and contact you soon.<br>
            If you have any questions, please contact our support team.
        </p>

        <div class="flex gap-2 mt-6">
            <Link href="/">
            <Button severity="contrast" icon="pi pi-home" label="Go To Home" />
            </Link>
            <Link v-if="course" :href="generateApplication.url(course.uuid)">
            <Button severity="contrast" icon="pi pi-plus" label="Apply for Another Course" />
            </Link>
        </div>
    </div>
</template>

<script setup lang="ts">
import { Link, usePage } from '@inertiajs/vue3';
import { computed } from 'vue';
import generateApplication from '../../../../routes/process-application/course'

const application = computed(() => {
    return usePage().props.application as any;
});
const course = computed(() => {
    return usePage().props.course as any;
});
</script>
