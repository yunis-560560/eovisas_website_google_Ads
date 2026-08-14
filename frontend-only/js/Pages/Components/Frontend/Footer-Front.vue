<template>
    <div class="container mx-auto">
        <footer class="px-2 py-4 lg:px-7.5 lg:py-8 mt-5 border-gray-300">
            <div class=" mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                <!-- Column 1 -->
                <div>
                    <!-- <h2 class="font-semibold mb-4 text-2xl">Explore Overseas</h2> -->
                     <!-- Desktop Logo -->
                    <div class="hidden lg:block">
                        <img src="https://eovisas.com/public-assets/images/logo.png" alt="Header Logo" class="h-18" />
                    </div>

                    <!-- Mobile Logo -->
                    <div class="block lg:hidden">
                        <img src="https://eovisas.com/public-assets/images/logo.png" alt="Header Logo" class="h-8" />
                    </div>
                    <p class="text-gray-600 text-lg hidden lg:block">© {{ new Date().getFullYear() }} EO</p>
                    <p class="text-gray-600 text-lg hidden lg:block">All rights reserved.</p>
                    <div class="flex gap-3 lg:mt-10">
                        <a href="https://www.facebook.com/profile.php?id=61585859645757" class="text-gray-600 hover:text-gray-800">
                            <i class="pi pi-facebook text-4xl"></i>
                        </a>
                        <!-- <a href="https://twitter.com/exploreoverseas" class="text-gray-600 hover:text-gray-800">
                            <i class="pi pi-twitter text-4xl"></i>
                        </a> -->
                        <a href="https://www.instagram.com/exploreoverseass" class="text-gray-600 hover:text-gray-800">
                            <i class="pi pi-instagram text-4xl"></i>
                        </a>
                        <a href="https://www.linkedin.com/company/explore-overseas" class="text-gray-600 hover:text-gray-800">
                            <i class="pi pi-linkedin text-4xl"></i>
                        </a>
                    </div>
                </div>
                

                <!-- Column 2 -->
                <div>
                    <h3 class="text-lg font-semibold mb-3">Company</h3>
                    <ul class="space-y-2 text-gray-600 text-lg">
                        <li v-for="link in footerlinks" :key="link.url"
                            :class="{ 'hidden': link.url === currentUrl }">
                            <Link :href="link.url" class="hover:text-gray-800" :aria-label="`Go to ${link.title} page`">
                            {{ link.title }}
                            </Link>
                        </li>
                    </ul>
                </div>

                <!-- Column 3 -->
                <div>
                    <h3 class="text-lg font-semibold mb-3">Legal Policy</h3>
                    <ul class="space-y-2 text-gray-600 text-lg">
                        <li v-for="page in policyPages" :key="page.title">
                            <Link :href="page.url" class="hover:text-gray-800">{{ page.title }}</Link>
                        </li>
                    </ul>
                </div>

                <!-- Column 4 -->
                <div>
                    <h3 class="text-2xl font-semibold mb-3">
                        Get Updates
                    </h3>
                    <p class="text-gray-600 text-lg mb-4">
                        Subscribe to our newsletter for the latest updates.
                    </p>
                    <div class="flex border border-gray-300 rounded">
                        <form @submit.prevent="subscribe" class="flex w-100">
                            <input type="email" placeholder="Enter your email"
                                class="rounded p-2 text-gray-600 text-lg w-full subscribeEmailInput"
                                v-model="form.email" />
                            <button class="rounded p-2" :disabled="form.processing">
                                <svg width="16" height="14" viewBox="0 0 16 14" fill="none"
                                    xmlns="http://www.w3.org/2000/svg">
                                    <path
                                        d="M14.8934 6.10401L14.8884 6.10184L1.54219 0.623878C1.42993 0.577383 1.30778 0.559148 1.18666 0.570804C1.06554 0.582461 0.949225 0.623646 0.848125 0.690675C0.741311 0.759936 0.653573 0.854389 0.592805 0.965537C0.532037 1.07668 0.500145 1.20104 0.5 1.32741V4.83084C0.50006 5.0036 0.561019 5.17093 0.67237 5.30399C0.783722 5.43704 0.938491 5.52749 1.11 5.55973L8.38906 6.89165C8.41767 6.89702 8.44348 6.9121 8.46205 6.93428C8.48062 6.95647 8.49078 6.98438 8.49078 7.01319C8.49078 7.04199 8.48062 7.0699 8.46205 7.09209C8.44348 7.11427 8.41767 7.12935 8.38906 7.13472L1.11031 8.46664C0.938851 8.4988 0.784092 8.58913 0.67269 8.72206C0.561288 8.85499 0.500219 9.02221 0.5 9.19491V12.699C0.499917 12.8196 0.530111 12.9384 0.587871 13.0447C0.645632 13.151 0.729152 13.2414 0.830938 13.3079C0.953375 13.3884 1.09706 13.4314 1.24406 13.4316C1.34626 13.4315 1.4474 13.4112 1.54156 13.3719L14.8875 7.92515L14.8934 7.92237C15.0731 7.84596 15.2262 7.71912 15.3337 7.55753C15.4413 7.39594 15.4986 7.20668 15.4986 7.01319C15.4986 6.81969 15.4413 6.63044 15.3337 6.46884C15.2262 6.30725 15.0731 6.18041 14.8934 6.10401Z"
                                        fill="#1A1A1A" />
                                </svg>
                            </button>
                        </form>
                    </div>
                    <span class="text-red-500" v-if="errors.email">{{ errors.email }}</span>
                    <span class="text-green-500 text-sm mt-2 block" v-if="success">{{ success }}</span>
                </div>
            </div>
            <div class="mt-8 pt-6 border-t border-gray-200 text-sm text-gray-500 text-center max-w-4xl mx-auto px-4">
                <p><strong>Disclaimer:</strong> We are an independent visa assistance service, not affiliated with any government or embassy. Fees include our service charge in addition to official visa fees.</p>
            </div>
            <p class="text-gray-600 text-lg mt-5 lg:hidden text-center">© {{ new Date().getFullYear() }} EOVISAS All rights
                reserved.</p>
            <!-- <p class="text-gray-600 text-lg mt-5 lg:hidden text-center">Designed and developed by <a href="www.skybridgeit.com" target="_blank" class="text-blue-500 hover:underline">SkyBridge IT Consulting</a></p> -->
        </footer>
    </div>
</template>

<script setup lang="ts">
import { Link, useForm, usePage } from '@inertiajs/vue3';
import { computed, ref } from 'vue';
import Newsletter from '../../../routes/newsletter';
import trackApplication from '../../../routes/trackApplication';
import blogs from '../../../routes/blogs';
import about from '../../../routes/about';
import home from '../../../routes/home';
import register from '../../../routes/register';


interface FormData {
    [key: string]: string;
    email: string;
}

const currentUrl = usePage().url;
const form = useForm<FormData>({
    email: '',
});

const footerlinks = [
    { title: 'Home', url: home.url() },
    { title: 'About Us', url: about.url() },
    { title: 'Blog', url: blogs.url() },
    { title: 'Sign Up', url: register.url() },
    { title: 'Track Application', url: trackApplication.url() },
    { title: 'Contact Us', url: `${about.url()}#contact` },
];

const errors = computed(() => form.errors as { email?: string });
const policyPages = computed(() => usePage().props.policyPages as { title: string; url: string }[]);
const success = ref<string | null>(null);

function subscribe(): void {
    form.post(Newsletter.url(), {
        preserveScroll: true,
        forceFormData: true,
        onSuccess: () => {
            form.reset();
            const flash = usePage().props.flash as { success?: string };
            if (flash.success) {
                success.value = flash.success;
            }
        },
        onError: () => {
            console.error('Error occurred during subscription.');
        },
    });
}
</script>

<style>
:root {
    --p-icon-size: 1.5rem;
}

.subscribeEmailInput:focus-visible {
    outline: none;
    border: none;
}
</style>
