<template>

    <Head>
        <title>
            Reset Password - {{ AppName }}
        </title>
    </Head>
    <div class="min-h-screen flex items-center justify-center bg-white">
        <div class="w-full max-w-md bg-black shadow-lg rounded-xl p-8">
            <div class="text-center mb-6">
                <h1 class="text-3xl font-bold text-gray-800 dark:text-white">Reset Your Password</h1>
                <p class="text-gray-600 dark:text-gray-400">Enter your new password below</p>
            </div>

            <form @submit.prevent="submit" class="space-y-4">
                <input type="hidden" v-model="form.token" readonly />
                <div>
                    <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email</label>
                    <InputText v-model="form.email" type="email" class="w-full" readonly />
                    <span class="text-red-500 text-sm" v-if="errors.email">{{ errors.email }}</span>
                </div>

                <div>
                    <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">New Password</label>
                    <Password v-model="form.password" type="password" class="w-full" toggle-mask />
                    <span class="text-red-500 text-sm" v-if="errors.password">{{ errors.password }}</span>
                </div>

                <div>
                    <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Confirm
                        Password</label>
                    <Password v-model="form.password_confirmation" type="password" class="w-full" toggle-mask />
                    <span class="text-red-500 text-sm" v-if="errors.password_confirmation">{{
                        errors.password_confirmation }}</span>
                </div>

                <button type="submit" class="w-full px-4 py-2 cursor-pointer mt-5 bg-white text-black font-semibold rounded-lg">
                    Reset Password
                </button>
            </form>

            <div class="text-center mt-4">
                <p class="text-sm text-gray-600 dark:text-gray-400">
                    Remembered your password?
                    <Link :href="login.url()" class="text-blue-600 hover:text-blue-500 ms-2 dark:text-blue-400">Login
                    </Link>
                </p>
            </div>

            <div class="mt-6 text-center text-sm text-gray-500 dark:text-gray-400">
                &copy; {{ new Date().getFullYear() }} {{ AppName }}. All rights reserved.
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { useForm, usePage, Head, Link } from '@inertiajs/vue3';
import InputText from 'primevue/inputtext';
import Button from 'primevue/button';
import { computed } from 'vue';
import login from '../../routes/admin/login';
import post from '../../routes/password/reset/post';

const { props } = usePage<{ email: string; token: string; appName: string }>();

const form = useForm({
    email: props.email,
    token: props.token,
    password: '',
    password_confirmation: '',
});

const submit = () => {
    form.post(post.url());
};

const AppName = computed(() => props.appName);
const errors = computed(() => {
    return form.errors;
});
</script>
