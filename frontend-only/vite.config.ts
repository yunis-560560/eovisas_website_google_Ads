import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import vue from '@vitejs/plugin-vue';
import path from 'path';
import Components from 'unplugin-vue-components/vite';
import { PrimeVueResolver } from '@primevue/auto-import-resolver';
import tailwindcss from '@tailwindcss/vite';
import { run } from "vite-plugin-run";

export default defineConfig({
    base: process.env.NODE_ENV === 'production' ? '/eovisas_website_google_Ads/' : '/',
    optimizeDeps: {
        exclude: [
            "@mediapipe/tasks-vision"
        ]
    },
    plugins: [
        vue({
            template: {
                transformAssetUrls: {
                    base: null,
                    includeAbsolute: false,
                },
            },
        }),
        tailwindcss(),
        Components({
            resolvers: [
                PrimeVueResolver()
            ]
        })
    ],
    resolve: {
        alias: {
            '@': path.resolve(__dirname, 'js'),
            '@inertiajs/vue3': path.resolve(__dirname, 'js/mock-inertia.ts')
        },
    },
    build: {
        rollupOptions: {
            output: {
                manualChunks(id) {
                    if (id.includes('node_modules')) {
                        if (id.includes('primevue')) {
                            return 'vendor_primevue';
                        }
                        if (id.includes('quill')) {
                            return 'vendor_quill';
                        }
                        if (id.includes('vue')) {
                            return 'vendor_vue';
                        }
                        return 'vendor';
                    }
                },
            },
        },
    },
});
