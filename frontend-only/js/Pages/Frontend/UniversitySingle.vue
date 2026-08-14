<template>

    <Head>
        <title>Explore Overseas - {{ university.name }}</title>
        <meta name="description" :content="university.short_description || 'Discover top universities abroad.'" />
        <link rel="icon" href="/favicon.ico" />
    </Head>

    <!-- Banner -->
    <div class="relative">
        <div class="bg-cover bg-center h-[500px]" :style="{ backgroundImage: 'url(' + university.logo + ')' }">
            <div class="bg-black opacity-50 h-full flex items-center justify-center">
                <div class="text-center text-white px-4">
                    <h1 class="text-5xl font-bold mb-4 drop-shadow-lg">Explore {{ university.name }}</h1>
                    <p class="text-xl drop-shadow">Experience global education in stunning campuses</p>
                </div>
            </div>
        </div>
    </div>

    <!-- Content -->
    <div class="bg-white text-gray-800 container mx-auto">
        <!-- University Header -->
        <div class="flex items-center gap-4 p-6 border-b">
            <img :src="university.logo" alt="University Logo" class="w-12 h-12 object-contain" />
            <div>
                <h1 class="text-2xl font-semibold">{{ university.name }}</h1>
                <p class="text-sm text-gray-500">📍 {{ university.country.name }}</p>
            </div>
        </div>

        <!-- About Section -->
        <section class="grid md:grid-cols-2 gap-10 p-6">
            <div class="overflow-y-auto pr-4">
                <h2 class="text-xl font-semibold mb-4">About {{ university.name }}</h2>

                <!-- Basic Info Grid -->
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6 text-sm">
                    <div>
                        <p class="text-gray-500">City</p>
                        <p class="font-medium">{{ university.city || 'N/A' }}</p>
                    </div>
                    <div>
                        <p class="text-gray-500">State</p>
                        <p class="font-medium">{{ university.state || 'N/A' }}</p>
                    </div>
                    <div>
                        <p class="text-gray-500">Website</p>
                        <a :href="university.website" target="_blank">
                            {{ university.website || 'N/A' }}
                        </a>
                    </div>
                    <div>
                        <p class="text-gray-500">Email</p>
                        <p class="font-medium">
                            <a :href="university.email ? `mailto:${university.email}` : undefined"
                                v-if="university.email">
                                {{ university.email }}
                            </a>
                            <span v-else>N/A</span>
                        </p>
                    </div>
                    <div>
                        <p class="text-gray-500">Contact Number</p>
                        <p class="font-medium">
                            <a :href="university.contact_number ? `tel:${university.contact_number}` : undefined"
                                v-if="university.contact_number">
                                {{ university.contact_number }}
                            </a>
                            <span v-else>N/A</span>
                        </p>
                    </div>
                    <div>
                        <p class="text-gray-500">Ranking</p>
                        <Badge :value="university.ranking" size="small" severity="contrast"></Badge>
                    </div>
                    <div>
                        <p class="text-gray-500">Living Expenses</p>
                        <Badge :value="university.living_expenses" size="small" severity="contrast"></Badge>
                    </div>
                    <div>
                        <p class="text-gray-500">Part Time Jobs</p>
                        <Badge :value="university.part_time_jobs" size="small" severity="contrast"></Badge>
                    </div>

                </div>

                <!-- Short Description -->
                <div class="text-sm text-gray-700 mb-4"
                    v-html="university.short_description || 'No short description available.'">
                </div>

                <!-- Long Description -->
                <div class="" v-if="university.long_description">
                    <div ref="shadowHost"></div>
                </div>
            </div>

            <!-- Right: Admission Requirements (Sticky) -->
            <div class="sticky top-6 self-start">
                <div class="bg-gray-50 p-6 rounded-lg border max-h-[90vh] overflow-y-auto">
                    <h3 class="text-lg font-semibold mb-4">Admission Requirements</h3>
                    <div class="grid grid-cols-4 gap-8 text-sm mb-4">
                        <div v-for="(data, index) in university.additional_data['requirements']">
                            <p class="font-medium">{{ index }} </p>
                            <p>{{ data }}</p>
                        </div>
                    </div>
                    <ul class="text-sm list-disc pl-5 text-gray-600 space-y-2">

                        <li>Applicants must be 18 years old by course start.</li>
                        <li>International students are considered on case-by-case basis.</li>
                        <li>Should provide certificate issued by ECA (IQAS).</li>
                        <li>Applicants must be 18 years old by course start.</li>
                    </ul>
                </div>
            </div>
        </section>



        <!-- Courses Offered -->
        <section class="px-6 pb-10" id="courses-offered">
            <h2 class="text-xl font-semibold mb-6">Courses Offered</h2>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div v-for="course in university.courses" :key="course.id"
                    class="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
                    <img :src="course.thumbnail" alt="Course Image" class="w-full h-40 object-cover" />
                    <div class="p-4 space-y-2">
                        <h3 class="text-lg font-semibold text-gray-800">{{ course.name }}</h3>
                        <p class="text-sm text-gray-500 line-clamp-2" v-if="course.description">
                            {{ course.description }}
                        </p>
                        <p class="text-sm text-gray-500" v-if="course.degree_level">🎓 {{ course.degree_level }}</p>
                        <p class="text-sm text-gray-500" v-if="course.duration">⏳ Duration: {{ course.duration || 'N/A'
                            }}</p>
                        <p class="text-sm text-gray-500" v-if="course.mode">📖 Mode: {{ course.mode || 'N/A' }}</p>
                        <p v-if="course.tuition_fee" class="text-sm text-gray-500">
                            💸 Tuition Fee: {{ course.tuition_fee }}
                        </p>
                        <Link :href="applyForm.url({
                            course: course.uuid
                        })"
                            class="inline-block mt-3 bg-black text-white text-sm px-4 py-2 rounded hover:bg-gray-800 transition-colors">
                        Apply Now
                        </Link>
                    </div>
                </div>
            </div>
        </section>



        <!-- Testimonials -->
        <section class="px-6 pb-16">
            <h2 class="text-xl font-semibold mb-4 text-center">Student Testimonials</h2>
            <p class="text-sm text-gray-600 mb-6 text-center">
                Placeholder for real testimonials.
            </p>
            <Carousel :value="testimonials" :numVisible="3" :numScroll="1" :autoplayInterval="3000" circular
                :responsiveOptions="responsiveOptions" :show-indicators="false">
                <template #item="{ data }">
                    <div
                        class="bg-gray-50 border p-6 rounded-lg relative mx-2 h-full min-h-80 flex flex-col justify-between">
                        <p class="text-sm text-gray-700 mb-4">{{ data.text }}</p>
                        <div class="flex justify-between items-center">
                            <div class="flex items-center gap-3">
                                <img :src="data.avatar" alt="Avatar" class="w-10 h-10 rounded-full" />
                                <p class="text-sm font-medium">{{ data.name }}</p>
                            </div>
                        </div>
                    </div>
                </template>
            </Carousel>
        </section>
    </div>

    <!-- CTA Section -->
    <section class="mt-14 bg-black text-white text-center py-20">
        <h2 class="text-2xl md:text-3xl font-semibold mb-3">Apply Now for the Upcoming Intake</h2>
        <p class="opacity-90 mb-6">Limited seats available. Scholarships for international students!</p>
        <a href="#courses-offered">
            <Button label="Start Application"
                class="!bg-white !text-black !border-2 !border-black hover:!bg-gray-200" />
        </a>
    </section>
</template>

<script lang="ts" setup>
import FrontLayout from '@/Layouts/FrontLayout.vue'
import { Head, Link, usePage } from '@inertiajs/vue3'
import { onMounted, ref } from 'vue';
import applyForm from '../../routes/process-application/course';
defineOptions({
    layout: FrontLayout,
})

const { university } = usePage().props as any;
const testimonials = [
    {
        name: "Sarah L",
        avatar: "https://i.pravatar.cc/100?img=1",
        text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Veniam illo laboriosam dolorum nesciunt atque aliquid.",
    },
    {
        name: "John D",
        avatar: "https://i.pravatar.cc/100?img=2",
        text: "Doloribus officiis doloremque minus facere molestias maiores distinctio pariatur velit tempore necessitatibus!",
    },
    {
        name: "Emily R",
        avatar: "https://i.pravatar.cc/100?img=3",
        text: "Voluptas commodi magnam atque earum quidem temporibus iusto obcaecati repellat veritatis!",
    },
    {
        name: "Ahmed K",
        avatar: "https://i.pravatar.cc/100?img=4",
        text: "Eos, repellendus! Assumenda molestiae perspiciatis, sequi nisi perferendis laboriosam optio.",
    },
    {
        name: "Lina M",
        avatar: "https://i.pravatar.cc/100?img=5",
        text: "Asperiores reprehenderit veniam voluptas explicabo fuga autem nisi doloremque. Maxime.",
    },
];

const responsiveOptions = ref([
    {
        breakpoint: '1400px',
        numVisible: 2,
        numScroll: 1
    },
    {
        breakpoint: '1199px',
        numVisible: 3,
        numScroll: 1
    },
    {
        breakpoint: '767px',
        numVisible: 2,
        numScroll: 1
    },
    {
        breakpoint: '575px',
        numVisible: 1,
        numScroll: 1
    }
]);

const shadowHost = ref<HTMLElement | null>(null);

onMounted(() => {
    if (shadowHost.value) {
        const shadowRoot = shadowHost.value.attachShadow({ mode: 'open' });

        const style = document.createElement('style');
        style.textContent = `
      body, div {
        font-family: Arial, sans-serif;
        line-height: 1.6;
        word-wrap: break-word;
        padding: 0;
        margin: 0;
      }
      p { margin-bottom: 1em; }
      h1, h2, h3 { margin: 1em 0 0.5em; }
    `;

        const wrapper = document.createElement('div');
        wrapper.innerHTML = university.long_description || '';

        shadowRoot.appendChild(style);
        shadowRoot.appendChild(wrapper);
    }
});
</script>
