<template>

    <Head>
        <title>Tutorials</title>
        <meta name="description" content="Explore our latest tutorials." />
        <link rel="icon" href="/favicon.ico" />
    </Head>

    <!-- All Tutorials Section -->
    <section class="py-12 bg-gray-50">
        <div class="container mx-auto px-4">
            <h3 class="text-xl md:text-2xl font-semibold mb-6">Our Tutorials</h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3  gap-8">
                <div v-for="(tutorial, idx) in tutorials" :key="idx"
                    class="bg-white rounded-lg shadow-md overflow-hidden flex flex-col">
                    <div class="p-4 flex-1">
                        <iframe
                            :src="getEmbedUrl(tutorial.link)"
                            class="w-full h-60 border border-gray-300 rounded"
                            frameborder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowfullscreen
                        ></iframe>
                        <h4 class="text-lg font-medium mt-4">{{ tutorial.title }}</h4>
                    </div>
                </div>
            </div>
            <div class="flex justify-center mt-10">
                <button @click="loadMore" :disabled="loadingMore || !hasMore"
                    class="px-10 py-3 border border-gray-400 rounded-full text-gray-700 font-medium hover:bg-gray-100 transition disabled:opacity-50 disabled:cursor-not-allowed">
                    <span v-if="loadingMore">Loading...</span>
                    <span v-else-if="hasMore">Load More</span>
                    <span v-else>No More Tutorials</span>
                </button>
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { Head, Link, usePage } from '@inertiajs/vue3'
import Button from 'primevue/button'
import 'vue3-carousel/carousel.css'
import { Carousel, Slide, Navigation } from 'vue3-carousel'
import { router } from '@inertiajs/vue3'
import FrontLayout from '@/Layouts/FrontLayout.vue'
import single from '../../routes/blogs/single'
import countryShow from '../../routes/country'


defineOptions({
    layout: FrontLayout,
})

const pagination = computed(() => usePage().props.tutorials as any || { data: [] })
const loadingMore = ref(false)
const hasMore = computed(() => pagination.value?.next_page_url !== null)
const tutorials = ref(pagination.value.data || [])
interface Destination {
    name: string
    thumbnail: string
}
const destinations = (usePage().props.destinations as Destination[]) || []
// Category tabs
const categories = computed(() => usePage().props.categories as any || []);
const selectedCategory = ref(categories.value[0]?.name || '');

const getEmbedUrl = (url: string) => {
    if (!url) return '';

    let videoId = '';

    // normal youtube link
    if (url.includes('watch?v=')) {
        videoId = url.split('v=')[1]?.split('&')[0];
    }

    // short link (youtu.be)
    else if (url.includes('youtu.be/')) {
        videoId = url.split('youtu.be/')[1]?.split('?')[0];
    }

    return videoId ? `https://www.youtube.com/embed/${videoId}` : '';
};

function loadMore() {
    if (!hasMore.value || loadingMore.value) return
    loadingMore.value = true
    router.get(
        pagination.value.next_page_url,
        {},
        {
            preserveScroll: true,
            preserveState: true,
            preserveUrl: true,
            only: ['tutorials'],
            onSuccess: (page: any) => {
                if (page?.props?.tutorials?.data) {
                    tutorials.value = tutorials.value.concat(page.props.tutorials.data)
                }
            },
            onFinish: () => {
                loadingMore.value = false
            }
        }
    )
}

</script>
