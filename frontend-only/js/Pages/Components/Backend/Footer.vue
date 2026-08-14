<template>
    <footer class="bg-black lg:border-s text-white py-4 fixed bottom-0 w-full hidden lg:block">
        <div class="text-center">
            <p>&copy; {{ new Date().getFullYear() }} {{ AppName }}. All rights reserved.</p>
        </div>
    </footer>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { usePage } from '@inertiajs/vue3';

const props = usePage();
const AppName = computed(() => props.props.appName);
</script>
