<template>
    <header class=" px-4 py-3 shadow-lg flex items-center justify-between border-b">
        <!-- Left: Hamburger on mobile -->
        <button class="lg:hidden" @click="$emit('toggle-sidebar')">
            <i class="pi pi-bars text-xl cursor-pointer"></i>
        </button>

        <!-- Middle: Search -->
        <div class="flex-1 text-center lg:text-left ml-4">
            <!-- Greeting to {{ AuthUser?.name }} -->
            <span class="text-lg font-semibold">
                Hello, {{ AuthUser?.name }}
            </span>
        </div>

        <!-- Right: Actions -->
        <div class="flex items-center space-x-4">
            <NotificationBell />
            <a
                href="/"
                title="Go to Home"
                target="_blank"
                class="inline-flex items-center justify-center w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors duration-150 shadow-sm"
            >
                <i class="pi pi-globe text-xl text-gray-700"></i>
            </a>
            <div class="relative group">
                <img :src="AuthUser?.avatar" class="w-8 h-8 rounded-full cursor-pointer border-2 border-dashed" />
                <div class="absolute right-0 w-48 bg-white rounded shadow-lg text-sm hidden group-hover:block z-10">
                    <div class="p-2">
                        <!-- Top: Avatar, name, and email (stacked vertically) -->
                        <div class="flex items-center mb-2">
                            <img :src="AuthUser?.avatar" class="w-10 h-10 rounded-full shadow-lg" />
                            <div class="ml-2">
                                <p class="font-semibold">{{ AuthUser?.name }}</p>
                            </div>
                        </div>
                        <!-- Bottom: Logout button -->
                        <div class="flex flex-col gap-2 items">
                            <Link :href="profile.url()" method="get" as="button"
                                class="w-full text-left bg-gray-100 rounded px-2 text-gray-800 cursor-pointer py-2">
                            Profile
                            </Link>
                            <Link :href="logout.url()" method="post" as="button"
                                class="w-full text-left bg-black rounded px-2 text-white cursor-pointer py-2">
                            Logout
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </header>
</template>

<script setup lang="ts">
import { Link, usePage } from '@inertiajs/vue3';
import { computed } from 'vue';
const { props } = usePage();
import logout from '../../../routes/admin/logout';
import profile from '../../../routes/admin/profile';
import NotificationBell from '../NotificationBell.vue';
const AppName = computed(() => props.appName);
interface AuthUserType {
    id: number;
    name: string;
    email: string;
    role: string;
    avatar: string;
}

const AuthUser = computed<AuthUserType | null>(() => props.authUser as AuthUserType | null);
</script>
