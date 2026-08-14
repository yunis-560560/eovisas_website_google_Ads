<template>

    <Head>
        <title>Blogs</title>
        <meta name="description" content="Explore our latest blogs and articles." />
        <link rel="icon" href="/favicon.ico" />
    </Head>

    <!-- Hero Section -->
    <div class="relative w-full h-screen">
        <div class="absolute inset-0 bg-black bg-opacity-40 bg-image z-10" loading="lazy"></div>
        <div class="relative z-20 flex flex-col items-center justify-center text-white text-center h-full px-4">
            <h1 class="text-3xl md:text-5xl font-bold mb-4">Inspiration for travel by real people</h1>
            <p class="text-lg md:text-xl mb-6">Book smart, travel simple</p>
            <Button label="Start planning your trip" class="p-button-rounded p-button-lg"
                style="background: #fff; color: #000; border: none;"
                @click="goHome" />
        </div>
    </div>

    <!-- All Posts Section -->
    <section class="py-12 bg-gray-50" id="more_destinations">
        <div class="container mx-auto px-4">
            <h3 class="text-xl md:text-2xl font-semibold mb-6">More destinations</h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3  gap-8">
                <div v-for="(post, idx) in posts" :key="idx"
                    class="bg-white rounded-lg shadow-md overflow-hidden flex flex-col">
                    <div class="relative">
                        <img :src="post?.image" :alt="post?.title" class="w-full h-48 object-cover"  v-if="post?.image" />
                    </div>
                    <div class="p-5 flex flex-col flex-1">
                        <h4 class="text-sm font-bold mb-3 cursor-pointer hover:text-blue-600 transition-colors" @click="router.get(single.url(post?.slug || ''))">{{ post?.title }}</h4>
                        <div class="flex items-center text-xs text-gray-500 mb-3 font-medium">
                            <img :src="post?.author?.avatar" alt="" class="w-5 h-5 rounded-full mr-2" v-if="post?.author?.avatar" />
                            <div v-else class="w-5 h-5 rounded-full mr-2 bg-purple-600 text-white flex items-center justify-center font-bold text-[10px]">PA</div>
                            <span class="mr-1">{{ post?.author?.name || 'Pavan' }}</span>
                            <span class="mx-1">-</span>
                            <span>{{ post?.created_at || 'April 16, 2026' }}</span>
                            <span class="ml-auto flex items-center gap-1 text-gray-400">
                                <i class="pi pi-share-alt text-[10px]"></i>
                                {{ formatShares(post?.shares || 10000) }} shares
                            </span>
                        </div>
                        <p class="text-gray-500 mb-4 flex-1 text-xs leading-relaxed line-clamp-3">{{ post?.excerpt }}</p>
                        <Link :href="single.url(post?.slug || '')"
                            class="text-black font-bold text-xs text-start cursor-pointer hover:underline">
                        View Post
                        </Link>
                    </div>
                </div>
            </div>
            <div class="flex justify-center mt-10">
                <button @click="loadMore" :disabled="loadingMore || !hasMore"
                    class="px-10 py-3 border border-gray-400 rounded-full text-gray-700 font-medium hover:bg-gray-100 transition disabled:opacity-50 disabled:cursor-not-allowed">
                    <span v-if="loadingMore">Loading...</span>
                    <span v-else-if="hasMore">Load More</span>
                    <span v-else>No More Posts</span>
                </button>
            </div>
        </div>
    </section>

    <!-- Carousel Section -->
    <section class="py-12 bg-white">
        <div class="container mx-auto px-4">
            <h2 class="text-2xl md:text-3xl font-semibold mb-2">Top Destinations</h2>
            <p class="text-gray-500 mb-6 text-sm">
                Tick one more destination off your bucket list with one of our most popular vacations.
            </p>
            <Carousel v-bind="carouselConfig" class="my-carousel" :gap="30">
                <Slide v-for="(destination, index) in destinations" :key="index">
                    <div class="carousel-card relative">
                        <Link :href="countryShow.url(destination.name)" class="absolute inset-0 z-10">
                        </Link>
                        <img :src="destination.thumbnail" :alt="destination.name"
                            class="w-full h-40 object-cover rounded" />
                        <h4 class="carousel-title mt-2">{{ destination.name }}</h4>
                    </div>
                </Slide>
                <template #addons>
                    <Navigation />
                </template>
            </Carousel>
        </div>
    </section>

    <!--  Filter Section -->
    <section class="bg-white py-12">
        <div class="container mx-auto px-4">
            <div class="flex flex-wrap gap-6 mb-8 border-b border-gray-200">
                <button v-for="cat in categories" :key="cat.name" @click="selectedCategory = cat.name"
                    :class="['pb-2 border-b-2 text-sm md:text-base',
                        selectedCategory === cat.name ? 'border-black text-black font-medium' : 'border-transparent text-gray-500 hover:text-black']">
                    {{ cat?.name }}
                </button>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-12 gap-8">
                <template v-for="cat in categories" :key="cat.id">
                    <template v-if="selectedCategory === cat.name">
                        <div class="md:col-span-6">
                            <div class="rounded overflow-hidden shadow-md relative">
                                <img :src="cat.posts?.[0]?.image" class="w-full h-60 object-cover"
                                    :alt="cat.posts?.[0]?.title"
                                    v-if="cat.posts?.[0]?.image" />
                                <div class="absolute top-3 left-3 flex gap-2 z-10"
                                    v-if="cat.posts?.[0]?.tags && cat.posts[0].tags.length">
                                    <span v-for="tag in cat.posts[0].tags" :key="tag"
                                        class="bg-white bg-opacity-80 text-gray-800 text-xs px-2 py-1 rounded mr-1">
                                        {{ tag }}
                                    </span>
                                </div>

                                <div class="p-4" v-if="cat.posts?.[0]">
                                    <p class="text-xs text-gray-400 mb-1">{{ cat.posts[0].created_at }}</p>
                                    <h2 class="text-lg font-semibold mb-2">{{ cat.posts[0].title }}</h2>
                                    <p class="text-gray-600 text-sm mb-4">{{ cat.posts[0].excerpt }}</p>
                                    <Link :href="single.url(cat.posts[0].slug || '')"
                                        class="text-black font-medium underline">View Post</Link>
                                </div>
                            </div>
                        </div>
                        <div class="md:col-span-6">
                            <div class="space-y-4">
                                <div v-for="post in cat.posts?.slice(1)" :key="post.id"
                                    class="flex gap-4 items-center border-b pb-4 relative">
                                    <Link :href="single.url(post.slug || '')" class="absolute inset-0 z-10"></Link>
                                    <img :src="post.image" class="w-20 h-20 object-cover rounded" />
                                    <div>
                                        <h3 class="text-sm font-medium">{{ post.title }}</h3>
                                        <p class="text-xs text-gray-400 mt-2">{{ post.created_at }}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </template>
                </template>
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

const goHome = () => {
    window.location.href = '#more_destinations';
};

const pagination = computed(() => usePage().props.posts as any || { data: [] })
const loadingMore = ref(false)
const hasMore = computed(() => pagination.value?.next_page_url !== null)
const posts = ref(pagination.value.data || [])
interface Destination {
    name: string
    thumbnail: string
}
const destinations = (usePage().props.destinations as Destination[]) || []
// Category tabs
const categories = computed(() => usePage().props.categories as any || []);
const selectedCategory = ref(categories.value[0]?.name || '');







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
            only: ['posts'],
            onSuccess: (page: any) => {
                if (page?.props?.posts?.data) {
                    posts.value = posts.value.concat(page.props.posts.data)
                }
            },
            onFinish: () => {
                loadingMore.value = false
            }
        }
    )
}






// Destination list



function formatShares(num: number): string {
    if (num >= 1_000_000) return (num / 1_000_000).toFixed(1).replace(/\.0$/, '') + 'M'
    if (num >= 1_000) return (num / 1_000).toFixed(1).replace(/\.0$/, '') + 'K'
    return num.toString()
}







// Carousel config
const carouselConfig = {
    height: '50vh',
    itemsToShow: 1.5,
    wrapAround: true,
    breakpoints: {
        0: { itemsToShow: 1 },
        640: { itemsToShow: 1 },
        768: { itemsToShow: 2.5 },
        1024: { itemsToShow: 3.5 },
        1280: { itemsToShow: 4.5 }
    }
}
</script>

<style scoped>
.bg-image {
    background-image: url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80');
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
}

.my-carousel {
    --vc-nav-background: rgba(255, 255, 255, 0.7);
    --vc-nav-border-radius: 100%;
    max-width: 100%;
    overflow: hidden;
}

.carousel-card {
    aspect-ratio: 1 / 1;
    border-radius: 10px;
    overflow: hidden;
    position: relative;
    background: #000;
}

.carousel-card img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.carousel-card::after {
    content: "";
    position: absolute;
    inset: 0;
    background: rgba(0, 0, 0, 0.4);
    z-index: 1;
}

.carousel-title {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    color: #fff;
    font-weight: bold;
    font-size: 1.25rem;
    z-index: 2;
    text-shadow: 0 2px 8px rgba(0, 0, 0, 0.7);
}
</style>
