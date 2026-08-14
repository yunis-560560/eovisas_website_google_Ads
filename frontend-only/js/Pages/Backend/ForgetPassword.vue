<template>
    <Head>
        <title>
            Forget Password - {{ AppName }}
        </title>
    </Head>
    <div class="min-h-screen flex items-center justify-center bg-white">
        <div class="w-full max-w-md bg-black shadow-lg rounded-xl p-8">
            <div class="text-center mb-6">
                <h1 class="text-3xl font-bold text-gray-800 mb-3 dark:text-white">Forgot Password?</h1>
                <p class="text-gray-600 dark:text-gray-400">Enter your email to reset your password</p>
            </div>

            <form @submit.prevent="submit" class="space-y-4">
                <div>
                    <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email</label>
                    <InputText v-model="form.email" type="email" class="w-full" />
                    <span class="text-red-500 text-sm" v-if="errors.email">{{ errors.email }}</span>
                </div>

                <button type="submit" class="w-full px-4 py-2 cursor-pointer mt-5 bg-white text-black font-semibold rounded-lg">
                    Send Reset Link
                </button>

                <div class="text-center mt-4">
                    <p class="text-sm text-gray-600 dark:text-gray-400">
                        Remembered your password?
                        <Link :href="login.url()" class="text-blue-600 hover:text-blue-500 ms-2 dark:text-blue-400">Login</Link>
                    </p>
                </div>
            </form>

            <div class="mt-6 text-center text-sm text-gray-500 dark:text-gray-400">
                &copy; {{ new Date().getFullYear() }} {{ AppName }}. All rights reserved.
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { useForm, usePage, Link, Head } from '@inertiajs/vue3';
import { computed } from 'vue';
import login from '../../routes/admin/login';
import post from '../../routes/admin/password/reset/post';

const form = useForm({
    email: '',
});

const submit = () => {
    form.post(post.url());
};

const { props } = usePage();
const AppName = computed(() => props.appName);
const errors = computed(() => {
    return form.errors;
});
</script>
