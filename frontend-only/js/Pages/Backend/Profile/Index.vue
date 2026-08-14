<script setup>
import { usePage, Head, Link } from '@inertiajs/vue3'
import AppLayout from '@/Layouts/AppLayout.vue';
import { computed } from 'vue';
const { props } = usePage();
import createoredit from '../../../routes/admin/users/createoredit';

const user = computed(() => props.user);
const AppName = computed(() => props.appName);

defineOptions({
    layout: AppLayout,
})
</script>

<template>

    <Head>
        <title>
            {{ user.name }} - Profile | {{ AppName }}
        </title>
    </Head>
    <div class="container mx-auto px-4 py-8">
        <div class="flex justify-between items-center mb-6">
            <h3 class="text-2xl font-bold">Profile</h3>
            <Link :href="createoredit.url({
                usertype: 'staff',
                uuid: user.uuid,
            })" class="ml-auto bg-blue-500 text-white px-4 py-2 rounded">
            Edit Profile
            </Link>
        </div>
        <div class="bg-white shadow-md rounded-lg p-6">
            <div class="flex items-center mb-4">
                <img :src="user.avatar" alt="User Avatar" class="w-16 h-16 rounded-full mr-4 border-2 border-dashed" />
                <div>
                    <h2 class="text-xl font-semibold">{{ user.name }}</h2>
                    <p class="text-gray-600">{{ user.email }}</p>
                </div>
            </div>
            <div class="mb-4">
                <h3 class="text-lg font-semibold">Email</h3>
                <p class="text-gray-700">{{ user.email }}</p>
            </div>
            <div class="mb-4">
                <h3 class="text-lg font-semibold">Phone Number </h3>
                <p class="text-gray-700">{{ user.phone || 'N/A' }}</p>
            </div>
        </div>
    </div>
</template>
