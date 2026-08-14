<template>

    <Head>
        <title>Explore Overseas — Programs</title>
        <meta name="description"
            content="Apply to top colleges worldwide. Get expert guidance, track your applications, and study abroad." />
    </Head>

    <div class="min-h-screen" id="apply-now">
        <!-- HERO -->
        <section class="container mx-auto px-4 md:px-6 lg:px-8 py-10 md:py-12">
            <div class="text-center mx-auto">
                <h1 class="text-3xl md:text-5xl font-bold tracking-tight">
                    Apply to top colleges worldwide
                </h1>
                <p class="mt-5 font-semibold">
                    Get expert guidance, track your applications, and make your study abroad dream a reality.
                </p>
                <div class="mx-auto mt-6">
                    <div
                        class="mt-6 inline-flex flex-col sm:flex-row items-stretch border border-gray-300 rounded sm:items-center bg-gray-50 justify-center">
                        <Select v-model="selectedCountry" :options="props.studentVisaCountries" optionLabel="name"
                            placeholder="Select Country"
                            class="w-full sm:w-[220px] !bg-gray-50 !border-none !shadow-none focus:!ring-0 focus:!shadow-none">
                            <template #value="{ value, placeholder }">
                                <div v-if="value" class="flex items-center gap-2">
                                    <img :src="value.thumbnail" class="w-5 h-5 rounded-full object-cover" />
                                    <span>{{ value.name }}</span>
                                </div>
                                <span v-else class="text-gray-400">{{ placeholder }}</span>
                            </template>
                            <template #option="{ option }">
                                <div class="flex items-center gap-2">
                                    <img :src="option.thumbnail" class="w-5 h-5 rounded-full object-cover" />
                                    <span>{{ option.name }}</span>
                                </div>
                            </template>
                        </Select>
                        <div class="relative w-full sm:w-[420px] align-content-center">
                            <InputText type="text" placeholder="Search for programs or universities"
                                class="w-full !bg-gray-50 pr-10 !border-none !shadow-none focus:!ring-0 focus:!shadow-none"
                                v-model="searchform.query" @input="debouncedSearch($event)" />
                            <Button icon="pi pi-search" class="!absolute right-1  top-1/2 -translate-y-1/2 h-9 w-9"
                                aria-label="Search" severity="contrast" />
                        </div>
                    </div>
                    <!-- University Search Dropdown -->
                    <div v-if="showUniversityDropdown" class=" bg-white shadow-xl z-10 border-t-0 sm:w-[620px] mx-auto">
                        <ul v-if="filteredUniversities.length > 0">
                            <li v-for="(university, index) in filteredUniversities" :key="index"
                                class="px-4 py-2 hover:bg-gray-100 cursor-pointer flex items-center gap-3 border-b last:border-b-0">
                                <Link
                                    :href="countryStudentUniversities.url({ slug: selectedCountry?.slug ?? '', university: university.slug })"
                                    class="flex items-center gap-3 w-full">
                                <img :src="university.logo" class="w-8 h-8 object-cover rounded-full" />
                                <span>{{ university.name }}</span>
                                </Link>
                            </li>
                        </ul>
                        <ul v-else class="px-4 py-2 text-gray-500">
                            <li class="px-4 py-2">No results found</li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>

        <!-- Tabs -->
        <section class="container mx-auto px-4 md:px-6 lg:px-8 position-relative">
            <TabView :lazy="true">
                <!-- Universities Tab -->
                <TabPanel header="Universities" :lazy="true" value="universities">
                    <div class="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

                        <template v-for="country in props.countries" :key="country.id">
                            <div v-for="university in country.universities" :key="university.id"
                                class="rounded-xl border bg-white hover:shadow-md transition">

                                <img :src="university.logo"
                                    class="w-full h-36 object-cover rounded-t-xl"
                                    :alt="university.name" />

                                <div class="p-4">
                                    <div class="text-xs text-gray-500 mb-1">
                                        {{ university.city }}, {{ university.state }}
                                    </div>

                                    <h3 class="font-medium leading-snug">
                                        {{ university.name }}
                                    </h3>

                                    <div class="mt-3 flex items-center justify-between">
                                        <Link
                                            :href="countryStudentUniversities.url({
                                                slug: country.slug,
                                                university: university.slug
                                            })"
                                            as="button"
                                            class="p-button p-component p-button-contrast p-button-outlined p-button-sm">

                                            <span class="p-button-icon p-button-icon-right pi pi-angle-right"></span>
                                            <span class="p-button-label">View Details</span>

                                        </Link>
                                    </div>
                                </div>

                            </div>
                        </template>

                    </div>
                </TabPanel>

                <!-- Countries Tab -->
                <TabPanel header="Countries" :value="'countries'">
                    <div class="mt-6">
                        <Carousel :value="props.studentVisaCountries" :numVisible="4" :numScroll="1"
                            :responsiveOptions="responsiveCountryCarousel" circular :autoplayInterval="4000"
                            :show-indicators="false" class="pb-4">
                            <template #item="{ data }">
                                <div class="mx-2 rounded-xl overflow-hidden bg-white border hover:shadow-md transition group"
                                    style="min-height: 280px">
                                    <div class="relative">
                                        <img :src="data.thumbnail" class="w-full h-65 object-cover" :alt="data.name" />
                                    </div>
                                    <div class="pt-6 px-4 pb-4">
                                        <h3 class="font-medium">{{ data.name }}</h3>
                                        <p class="text-sm text-gray-500 mt-1 line-clamp-2">
                                            Explore universities and opportunities here
                                        </p>
                                        <div class="mt-4">
                                            <Link :href="countryStudentApply.url({
                                                slug: data.slug,
                                            })" class="inline-flex items-center gap-2">
                                            <Button label="Explore" severity="contrast" icon="pi pi-angle-right"
                                                iconPos="right" class="p-button-outlined p-button-sm">
                                            </Button>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </template>
                        </Carousel>
                    </div>
                </TabPanel>
            </TabView>
        </section>

        <!-- Bottom CTA -->
        <section class="mt-14 bg-black text-white text-center py-20">
            <h2 class="text-2xl md:text-3xl font-semibold mb-3">
                Apply Now for the Upcoming Intake
            </h2>
            <p class="opacity-90 mb-6">Limited seats available. Scholarships for international students!</p>
            <a href="#apply-now">
                <Button label="Start Application"
                    class="!bg-white !text-black !border-2 !border-black hover:!bg-gray-200 " />
            </a>
        </section>
    </div>
</template>

<script lang="ts" setup>
import FrontLayout from '@/Layouts/FrontLayout.vue'
import { Head, Link, useForm, usePage } from '@inertiajs/vue3'
import { computed, ref } from 'vue'
import Dropdown from 'primevue/dropdown'
import InputText from 'primevue/inputtext'
import Button from 'primevue/button'
import TabView from 'primevue/tabview'
import TabPanel from 'primevue/tabpanel'
import Carousel from 'primevue/carousel'
import { countryStudentUniversities } from '../../routes/country-student-universities'
import { countryStudentSearch } from '../../routes/country-student-search'
import countryStudentApply from '../../routes/country-student'

defineOptions({ layout: FrontLayout })

interface PageProps {
    [key: string]: unknown
    studentVisaCountries: Array<{
        id: number
        name: string
        thumbnail: string
        slug: string
    }>
    countries: Array<{
        id: number
        name: string
        slug: string
        universities: Array<{
            id: number
            name: string
            city: string
            state: string
            logo: string
            slug: string
            is_active: boolean
            short_description: string
        }>
    }>
    searchuniversities: Array<{
        slug: string
        universities: Array<{
            id: number
            name: string
            city: string
            state: string
            logo: string
            slug: string
            is_active: boolean
            short_description: string
        }>
    }>
}
const props = usePage<PageProps>().props
const selectedCountry = ref<PageProps['studentVisaCountries'][0] | null>(null);
const urlParts = window.location.pathname.split('/');
const showUniversityDropdown = ref(false)
const countrySlugIndex = urlParts.findIndex(part => part === 'country');
if (countrySlugIndex !== -1 && urlParts.length > countrySlugIndex + 1) {
    const slug = urlParts[countrySlugIndex + 1];
    const found = props.studentVisaCountries.find(c => c.slug === slug);
    if (found) {
        selectedCountry.value = found;
    } else {
        selectedCountry.value = props.studentVisaCountries.length > 0 ? props.studentVisaCountries[0] : null;
    }
}
const responsiveCountryCarousel = [
    { breakpoint: '1400px', numVisible: 4, numScroll: 1 },
    { breakpoint: '1200px', numVisible: 3, numScroll: 1 },
    { breakpoint: '768px', numVisible: 2, numScroll: 1 },
    { breakpoint: '480px', numVisible: 1, numScroll: 1 }
]
const searchform = useForm({
    query: '',
    country: selectedCountry.value ? selectedCountry.value.slug : ''
})
const filteredUniversities = ref<PageProps['countries'][0]['universities']>([]);
const debouncedSearch = debounce((event: Event) => {
    searchform.post(countryStudentSearch.url(), {
        preserveScroll: true,
        preserveState: true,
        preserveUrl: true,
        onSuccess: () => {
            const updatedProps = usePage().props as unknown as PageProps
            const matchedCountry = updatedProps.searchuniversities.find(
                country => country.slug === selectedCountry.value?.slug
            )
            filteredUniversities.value = matchedCountry?.universities || []
            showUniversityDropdown.value = true
        },
        onError: () => {
            showUniversityDropdown.value = false
        }
    });
}, 400);




function debounce<T extends (...args: any[]) => void>(func: T, wait: number): T {
    let timeout: ReturnType<typeof setTimeout>;
    return function (this: any, ...args: any[]) {
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(this, args), wait);
    } as T;
}
</script>

<style scoped>
.line-clamp-2 {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
}

.p-tabview-ink-bar {
    background-color: black !important;
}
</style>
