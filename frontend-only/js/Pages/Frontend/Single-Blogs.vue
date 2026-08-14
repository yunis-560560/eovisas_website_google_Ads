<template>

    <Head>
        <title>
            Business Visa - Explore Overseas
        </title>
    </Head>
    <Header />

    <div class="relative w-full">
        <img :src="post.slider_image || '/images/default-slider.jpg'" alt="Travel Inspiration"
            class="w-full h-auto object-cover object-center" />
        <!-- Content at bottom -->
        <div class="absolute bottom-0 left-0 right-0 px-4 pb-6 text-white z-10">
            <h1 class="text-3xl md:text-5xl font-bold mb-2 drop-shadow-lg">
                {{ post.slider_heading || 'Explore Overseas' }}
            </h1>
            <p class="text-lg md:text-xl drop-shadow">
                {{ post.slider_subheading || 'Your gateway to the world of travel and adventure.' }}
            </p>
        </div>
    </div>





    <div class="container mx-auto mt-25 lg:px-7.5 px-2 pb-10">
        <!-- 2 col 70/30 -->
        <div class="flex lg:flex-row flex-col mt-10 gap-5">
            <div class="lg:w-2/3 w-full">
                <h2 class="text-3xl font-medium" v-html="post.title">
                </h2>
                <!-- <p class="mt-5" v-html="safeContent"></p> -->
                <div class="mt-5" v-html="safeContent"></div>
                <BlogShare :blog="post" />
            </div>
            <div class="lg:w-1/3 w-full">
                <div class="rounded-2xl lg:mb-20 mb-10 border overflow-hidden">
                    <div class="p-5 text-white bg-black">
                        Plan Your Trip Now
                    </div>
                    <div class="p-5">
                        <div class="flex flex-col gap-4">
                            <div class="flex gap-6 items-center">
                                <span class="pi pi-phone text-blue-400"></span>
                                <a href="tel:6295550129" class="hover:underline">9515813111</a>
                            </div>
                            <div class="flex gap-6 items-center">
                                <span class="pi pi-envelope text-blue-400"></span>
                                <a href="support@eovisas.com"
                                    class="hover:underline">support@eovisas.com</a>
                            </div>
                            <div class="flex gap-6 items-center">
                                <span class="pi pi-map-marker text-blue-400"></span>
                                2nd floor, No. 16, Saroja Complex, Kukatpally Housing Board Rd, near Metro Station, Bhagya Nagar Colony, Kukatpally, Hyderabad, Telangana 500072
                            </div>
                            <div class="flex gap-3 mt-5 font-semibold items-center cursor-pointer" @click="router.get('/about#contact')">
                                Contact Us
                                <span class="pi pi-arrow-up-right">
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
                <b>Find Country</b>
                <div class="flex border rounded-2xl mt-5">
                    <input type="email" placeholder="Search Country Name"
                        class="rounded px-4 py-2 text-black text-lg w-full subscribeEmailInput" v-model="search" />
                    <button class="rounded p-2 pe-3">
                        <span class="pi pi-arrow-right"></span>
                    </button>
                </div>
                <div class="shadow p-5 mt-10 rounded">
                    <div class="flex flex-col gap-4">
                        <div v-for="(data, idx) in countries" :key="data.id">
                            <Link
                                :href="country.url({ slug: data.slug })"
                                class="w-full flex justify-between cursor-pointer mb-1 pb-2"
                                :class="{
                                    'border-b border-gray-300': idx !== countries.length - 1
                                }"
                            >
                                <b>{{ data.name }} </b>
                                <span class="pi pi-arrow-right"></span>
                            </Link>
                        </div>
                    </div>
                </div>
                <div class="shadow p-5 rounded-lg mt-10" v-if="oldPosts.length">
                    <h3 class="text-xl font-semibold mb-4">Popular Post</h3>
                    <div class="flex flex-col gap-4">
                        <div class="flex items-center gap-3" v-for="post in oldPosts" :key="post.id">
                            <img :src="post.image" alt="" class="w-20 h-20 bg-gray-300 rounded" />
                            <div>
                                <p class="text-sm text-gray-500">{{ post.created_at }}</p>
                                <Link :href="single.url(post.slug)" class="text-base font-medium hover:underline">
                                {{ post.title }}
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="shadow p-5 rounded-lg mt-10">
                    <h3 class="text-xl font-semibold mb-4">Category</h3>
                    <ul class="list-none space-y-2">
                        <li class="text-base text-gray-700" v-for="data in categories" :key="data.id">
                            <Link :href="category.url(data.slug)" class="hover:underline">{{ data.name }}</Link>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    </div>

    <section class="py-12 bg-gray-50" v-if="relatedPosts.length">
        <div class="container mx-auto px-4">
            <h3 class="text-xl md:text-2xl font-semibold mb-6">More destinations</h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3  gap-8">
                <div v-for="(post, idx) in relatedPosts" :key="idx"
                    class="bg-white rounded-lg shadow-md overflow-hidden flex flex-col">
                    <div class="relative">
                        <img :src="post?.image" :alt="post?.title" class="w-full h-64 object-cover" />
                        <div class="absolute top-3 left-3 flex gap-2">
                            <span v-for="tag in post?.tags" :key="tag"
                                class="bg-white bg-opacity-80 text-gray-800 text-xs px-2 py-1 rounded mr-1">
                                {{ tag }}
                            </span>
                        </div>
                    </div>
                    <div class="p-6 flex flex-col flex-1">
                        <h4 class="text-lg font-bold mb-2">{{ post?.title }}</h4>
                        <div class="flex items-center text-sm text-gray-500 mb-2">
                            <img :src="post?.author?.avatar" alt="" class="w-6 h-6 rounded-full mr-2" />
                            <span>{{ post?.author?.name }}</span>
                            <span class="mx-2">—</span>
                            <span>{{ post?.created_at }}</span>
                            <span v-if="!post?.shares" class="ms-5 flex items-center gap-2">
                                <i class="pi pi-share-alt text-base"></i>
                                {{ formatShares(post?.shares || 10000) }} shares
                            </span>
                        </div>
                        <p class="text-gray-600 mb-4 flex-1 text-pretty">{{ post?.excerpt }}</p>
                        <Link :href="single.url(post?.slug || '')"
                            class="text-black underline font-medium text-start cursor-pointer">
                        View Post
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    </section>
    <Footer />
</template>
<script setup lang="ts">
import Header from '../Components/Frontend/Header-Front.vue';
import Footer from '../Components/Frontend/Footer-Front.vue';
import { Link, router, usePage } from '@inertiajs/vue3';
import { Head } from '@inertiajs/vue3';
import country from '../../routes/country';
import countriessearch from '../../routes/countriessearch';
import single from '../../routes/blogs/single';
import category from '../../routes/blogs/category';
import { computed, ref, watch } from 'vue';
import BlogShare from './BlogShare.vue';
import DOMPurify from 'dompurify';

const search = ref('');

const pageprops = computed(() => usePage<any>().props);
const countries = computed(() => pageprops.value.countries);
const post = computed(() => pageprops.value.post);
const relatedPosts = computed(() => pageprops.value.relatedPosts);
const oldPosts = computed(() => pageprops.value.oldPosts);
const categories = computed(() => pageprops.value.categories);

const safeContent = computed(() => {
    let raw = post.value?.content || '';

    // Replace escaped <br> manually
    raw = raw.replace(/&lt;br\s*\/?&gt;/gi, '<br>');

    // Decode remaining HTML
    const txt = document.createElement('textarea');
    txt.innerHTML = raw;
    const decoded = txt.value;

    return DOMPurify.sanitize(decoded, {
        ALLOWED_TAGS: ['br', 'p', 'b', 'strong', 'i', 'em', 'ul', 'ol', 'li', 'h1', 'h2', 'h3']
    });
});

function debounce(func: Function, delay: number) {
    let timer: ReturnType<typeof setTimeout>;
    return function (this: any, ...args: any[]) {
        clearTimeout(timer);
        timer = setTimeout(() => {
            func.apply(this, args);
        }, delay);
    };
}

const fetchCountries = debounce(() => {
    router.get(countriessearch.url(), { search: search.value }, {
        preserveScroll: true,
        preserveState: true,
        preserveUrl: true,
        only: ['countries'],
        onSuccess: () => {
            console.log('Countries updated:', pageprops.value.countries);
        }
    });
}, 500);

watch(search, () => {
    fetchCountries();
});

function formatShares(num: number): string {
    if (num >= 1_000_000) return (num / 1_000_000).toFixed(1).replace(/\.0$/, '') + 'M'
    if (num >= 1_000) return (num / 1_000).toFixed(1).replace(/\.0$/, '') + 'K'
    return num.toString()
}
</script>
