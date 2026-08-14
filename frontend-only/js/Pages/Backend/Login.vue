<template>
    <Head>
        <title>
            Login - {{ AppName }}
        </title>
    </Head>
    <div class="min-h-screen flex items-center justify-center bg-gray-100">
        <div class="w-full max-w-md bg-black shadow-lg rounded-xl p-8">
            <!-- Welcome Back -->
            <div class="text-center mb-6">
                <h1 class="text-3xl font-bold dark:text-white">Welcome Back!</h1>
                <p class="text-gray-600 dark:text-gray-400">Please sign in to continue</p>
            </div>

            <!-- Login Form -->
            <form @submit.prevent="submit" class="space-y-4">
                <div>
                    <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email</label>
                    <InputText v-model="form.email" type="email" class="w-full" />
                    <span class="text-red-500 text-sm" v-if="errors.email">{{ errors.email }}</span>
                </div>

                <div>
                    <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Password</label>
                    <Password v-model="form.password" type="password" class="w-full" :feedback="false" toggle-mask />
                    <span class="text-red-500 text-sm" v-if="errors.password">{{ errors.password }}</span>
                </div>

                <div class="flex items-center justify-between">
                    <label class="inline-flex items-center text-sm">
                        <input type="checkbox" v-model="form.remember" class="form-checkbox" />
                        <span class="ml-2 text-gray-700 dark:text-gray-300">Remember me</span>
                    </label>
                    <Link :href="resetPasswordUrl" class="text-sm text-blue-600 hover:text-blue-500 dark:text-blue-400">Forgot password?</Link>
                </div>

                <button type="submit" class="w-full px-4 py-2 cursor-pointer bg-white text-black font-semibold rounded-lg">
                    Login
                </button>
            </form>

            <!-- Footer -->
            <div class="mt-6 text-center text-sm text-gray-500 dark:text-gray-400">
                &copy; {{ new Date().getFullYear() }} {{ AppName }}. All rights reserved.
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { useForm, usePage, Link, Head } from '@inertiajs/vue3';
import InputText from 'primevue/inputtext';
import Button from 'primevue/button';
import { computed } from 'vue';
import { reset } from '../../routes/admin/password/reset';
import post from '../../routes/admin/login/post';

const form = useForm({
    email: '',
    password: '',
    remember: false,
});

const submit = () => {
    form.post(post.url());
};

const { props } = usePage();
const AppName = computed(() => props.appName);

const errors = computed(() => {
    return form.errors;
});

const resetPasswordUrl = reset.url();
</script>

<style>
    .p-password input.p-password-input {
        width: 100% !important;
    }
</style>
