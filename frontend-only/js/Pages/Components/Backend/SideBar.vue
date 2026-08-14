<template>
    <!-- Overlay for mobile -->
    <div v-if="open" class="fixed inset-0  bg-opacity-40 z-40 lg:hidden" @click="$emit('close')" />

    <!-- Sidebar -->
    <aside :class="[
        'fixed top-0 left-0 h-full relative w-64 bg-black text-white shadow-lg z-50 transform transition-transform duration-200 ease-in-out overflow-y-auto',
        open ? 'translate-x-0' : '-translate-x-full',
        'lg:translate-x-0 lg:static lg:shadow-none'
    ]">
        <!-- Header -->
        <div class="p-4 text-xl font-bold border-b border-gray-700">
            {{ AppName }}
        </div>

        <!-- Menu -->
        <nav class="mt-4">
            <ul>
                <li v-for="(item, index) in menuItems" :key="index" class="px-2">
                    <!-- Item with children -->
                    <div v-if="item.children && item.children.length" class="flex flex-col">
                        <button @click="toggleDropdown(index)"
                            class="flex items-center justify-between w-full px-4 py-2 rounded hover:bg-white/10"
                            :class="{ 'bg-white/10': openDropdown === index }">
                            <div class="flex items-center">
                                <span :class="item.icon" class="mr-2"></span>
                                {{ item.name }}
                            </div>
                            <span class="pi pi-angle-down transition-transform duration-200"
                                :class="{ 'rotate-180': openDropdown === index }" />
                        </button>
                        <ul v-show="openDropdown === index" class="ml-6 mt-1 space-y-1">
                            <li v-for="(child, cIndex) in item.children" :key="cIndex">
                                <Link :href="child.route || '#'"
                                    class="flex items-center text-sm px-4 py-2 rounded hover:bg-white/10"
                                    :class="{ 'bg-white/20 font-bold': isActive(child.route) }">
                                <span :class="child.icon" class="mr-2"></span>
                                {{ child.name }}
                                </Link>
                            </li>
                        </ul>
                    </div>

                    <!-- Item without children -->
                    <div v-else>
                        <Link :href="item.route || '#'" class="flex items-center px-4 py-2 rounded hover:bg-white/10"
                            :class="{ 'bg-white/20 font-bold': isActive(item.route) }">
                        <span :class="item.icon" class="mr-2"></span>
                        {{ item.name }}
                        </Link>
                    </div>
                </li>
            </ul>
        </nav>

        <!-- Footer -->
        <div class="p-4 border-t border-gray-700 text-sm absolute bottom-0 w-full text-center text-gray-400">
            <p>&copy; {{ new Date().getFullYear() }} {{ AppName }}</p>
            <p>All rights reserved.</p>
        </div>
    </aside>
</template>

<script setup lang="ts">
import { computed, ref, watch } from "vue";
import { usePage, Link } from "@inertiajs/vue3";

defineProps<{ open: boolean }>();
defineEmits(["close"]);

const currentUrl = computed(() => usePage().props.currentUrl as {
    path: string;
    fullUrl: string;
    query: Record<string, any>;
    routeName: string | null;
    url: string;
});

const url = computed(() => {
    return currentUrl.value.url;
});

const isActive = (route: string | undefined): boolean => {
    if (!route) return false;
    return currentUrl.value.path === route || currentUrl.value.fullUrl === route;
};

interface MenuItem {
    name: string;
    icon: string;
    route?: string;
    permission?: string;
    children?: MenuItem[];
}

interface AuthUser {
    menu: MenuItem[];
}

interface PageProps {
    appName: string;
    authUser?: AuthUser;
    currentUrl: {
        path: string;
        fullUrl: string;
        query: Record<string, any>;
        routeName: string | null;
        url: string;
    };
    [key: string]: unknown;
}

const page = usePage<PageProps>();
const AppName = computed(() => page.props.appName);

const menuItems = ref<MenuItem[]>(page.props.authUser?.menu ?? []);
watch(
    () => page.props.authUser?.menu,
    (newMenu) => {
        menuItems.value = newMenu ?? [];
    },
    { deep: true }
);

// Dropdown toggle state
const openDropdown = ref<number | null>(null);
const toggleDropdown = (index: number) => {
    openDropdown.value = openDropdown.value === index ? null : index;
};
</script>
