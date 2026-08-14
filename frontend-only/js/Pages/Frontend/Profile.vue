<template>

    <Head>
        <title>
            Profile
        </title>
        <meta name="description" content="View and edit your profile information." />
    </Head>

    <div class="px-2 py-4 lg:px-7.5 lg:py-8 mt-5 container mx-auto">
        <div class="mb-6 flex items-center justify-between">

            <!-- LEFT: Welcome -->
            <div class="flex items-center gap-4">
                <img
                    :src="user?.avatar || 'https://placehold.co/64x64?text=No+Image'"
                    alt="Profile"
                    class="w-12 h-12 rounded-full object-cover border"
                />
                <div class="text-left">
                    <div class="font-semibold text-sm text-gray-800">
                        <h1>Welcome,{{ user?.full_name || user?.name }}</h1>
                    </div>
                    <div class="text-gray-400 mt-1">
                        {{ user?.email }}
                    </div>
                    <div class="text-gray-400 mt-1">
                        {{ user?.phone }}
                    </div>
                    <p class="text-sm text-gray-400 mt-1">
                        {{ formattedDate }}
                    </p>
                </div>
            </div>         

        </div>

        <!-- SEARCH (CENTERED LIKE HERO) -->
        <div class="mt-6 flex justify-center animate-fade-in-up-delay">
            <div class="mt-6 flex justify-center animate-fade-in-up-delay">
                <div ref="searchBoxRef" class="w-full max-w-2xl relative px-2 md:px-0">

                    <div
                        class="flex flex-col md:flex-row gap-3 md:gap-0 md:items-center bg-white shadow-xl rounded-2xl px-4 py-3 border border-gray-100 transition-all duration-300 hover:shadow-2xl search-glow"
                    >

                        <!-- Input -->
                        <input
                            type="text"
                            placeholder="Search your favourite destination"
                            v-model="search"
                            @input="onSearchInput"
                            class="w-full md:flex-1 outline-none text-sm"
                        />

                        <!-- Dropdown -->
                        <select v-model="visaType" class="w-full md:w-auto md:mx-3 text-sm border rounded-lg px-3 py-2 md:border-0">
                            <option value="all">All Visa Types: {{ visaCounts.all }}</option>
                            <option value="free">Visa Free: {{ visaCounts.free }}</option>
                            <option value="visa_on_arrival">Visa on Arrival: {{ visaCounts.visa_on_arrival }}</option>
                            <option value="e-visas">e-Visas: {{ visaCounts['e-visas'] }}</option>
                            <option value="Sticker Visa">Sticker Visa: {{ visaCounts['Sticker Visa'] }}</option>
                        </select>

                        <div
                            class="hidden md:flex items-center justify-center text-lg"
                        >
                            🔍
                        </div>
                    </div>

                    <!-- Dropdown -->
                    <div
                        v-if="showDropdown"
                        class="absolute z-50 w-full bg-white shadow-xl rounded-b-2xl mt-1 max-h-60 overflow-y-auto border"
                    >

                        <div v-if="filteredDestinations.length">
                            <div
                                v-for="(destination, index) in filteredDestinations"
                                :key="index"
                                class="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                                @click="selectDestination(destination)"
                            >
                                {{ destination.name }}
                            </div>
                        </div>

                        <div v-else class="px-4 py-2 text-gray-500">
                            No results found
                        </div>

                    </div>

                </div>
            </div>
        </div>
        <div
            class="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8"
        >
            <div
                v-for="application in applications"
                :key="application.id"
                class="flex flex-col md:flex-row items-start gap-8"
            >
                <!-- Country Image -->
                <div>
                    <img
                        :src="application?.country?.thumbnail || 'https://placehold.co/300x200?text=No+Image'"
                        alt="Country"
                        class="w-72 h-56 rounded-2xl object-cover border shadow"
                    />
                </div>
                <!-- Info & Actions -->
                <div class="flex-1 flex flex-col justify-center">
                    <div class="text-2xl font-semibold text-gray-800 mb-1">
                        {{ application?.country?.name || 'Country' }}
                    </div>
                    <div class="text-gray-500 mb-2 text-base capitalize">
                        {{ application?.visa_type }}
                        <span class="text-sm text-gray-400">
                            {{ application?.token ? `- ${application.token}` : '' }} {{ application?.created_at ? `- ${new Date(application.created_at).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                        })}` : '' }}
                        </span>
                    </div>
                    <div v-if="!(application?.status !== 'completed' && application?.status !== 'rejected' && [0, 1].includes(application?.current_step))">
                        <div class="text-sm text-gray-500">
                            Status: <span :class="getStatusLabel(application?.status, application?.current_step)">{{ getStatusLabel(application?.status, application?.current_step) }}</span>
                        </div>
                    </div>
                    <div>
                        <div class="flex flex-col gap-3 mt-2">
                            <Link
                                :href="applicationUrl.url({ applicationToken: application.token })"
                                v-if="application?.status !== 'completed' && application?.status !== 'rejected' && [0, 1].includes(application?.current_step)"
                            >
                                <Button :label="getStatusLabel(application?.status, application?.current_step)" severity="contrast" icon="pi pi-arrow-up-right" iconPos="right" />
                            </Link>

                            <Link :href="trackApplicationUrl.url({ token: application?.token })">
                                <Button label="Track Application" severity="contrast"
                                    icon="pi pi-search" iconPos="right" class="w-full md:w-auto"
                                />
                            </Link>

                            <!-- ✅ EDIT + DELETE SAME ROW -->
                            <div class="flex gap-2">

                                <!-- EDIT -->

                                <button
                                    @click="editApplication(application.token)"
                                    :disabled="application.is_expired || application.status != 'pending'"
                                    class="px-3 py-1 rounded text-sm border"
                                    :class="
                                        application.is_expired || application.status != 'pending'
                                            ? 'bg-red-100 border-red-300 text-red-700 cursor-not-allowed opacity-100 px-4 py-2 rounded text-sm flex-1'
                                            : 'bg-black border-black text-white hover:bg-gray-800 px-4 py-2 rounded text-sm flex-1'
                                    "
                                >
                                    Edit
                                </button>

                                <!-- DELETE -->
                                <button
                                    @click="deleteApplication(application.token)"
                                    class="bg-black text-white px-4 py-2 rounded text-sm flex-1">
                                    Delete
                                </button>

                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
import { Head, usePage, Link } from '@inertiajs/vue3';
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue';
import FrontLayout from '../../Layouts/FrontLayout.vue';
import applicationUrl from '../../routes/application';
import trackApplicationUrl from '../../routes/trackApplication';


defineOptions({
    layout: FrontLayout
});

// FORMAT IS Tue, 17 June 2025
const formattedDate = ref(new Date().toLocaleDateString('en-US', {
    weekday: 'short',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
}));

import myApplications from '../../routes/myApplications.ts'
import { router } from '@inertiajs/vue3'

// EDIT
const editApplication = (token: string) => {
    router.visit(myApplications.edit.url(token))
}

// DELETE
const deleteApplication = (token: string) => {
    if (!confirm('Are you sure you want to delete this application?')) return

    router.delete(myApplications.destroy.url(token))
}

const user = computed(() => usePage().props.user as any);
const applications = computed(() => usePage().props.application as any);


const getStatusLabel = (status: string, currentStep: number) => {
    let statusClass = '';
    /*
    if current is is 0 then form fill up pending
    if current is is 1 then payment pending
    then show return status accordingly
    */
    if (currentStep === 0) {
        statusClass = 'text-yellow-600';
        return 'Form fill up pending';
    } else if (currentStep === 1) {
        statusClass = 'text-yellow-600';
        return 'Payment pending';
    } else {
        return `${status.charAt(0).toUpperCase() + status.slice(1)}`;
    }
};

import countryShow from '../../routes/country'

const search = ref('')
const showDropdown = ref(false)
const searchBoxRef = ref<HTMLElement | null>(null)

const visaType = ref<'all' | 'free' | 'visa_on_arrival' | 'e-visas' | 'Sticker Visa'>('all')

// IMPORTANT: you must send destinations from backend
const destinations = computed(() => usePage().props.destinations as any)

const VISA_ON_ARRIVAL_COUNTRIES = [
    'Indonesia','Seychelles','Comoros','Madagascar','Tanzania','Zimbabwe',
    'Zambia','Bolivia','Jordan','Laos','Cambodia','Somalia','Guinea-Bissau',
    'Cabo Verde','Mauritania','Burundi','Marshall Islands','Tuvalu',
    'Tonga','Nauru','Timor Leste','Lebanon'
];

// const VISA_ON_ARRIVAL_COUNTRIES = [
//   'Samoa','Burundi','Mauritania','Marshall Islands','Mauritius',
//   'Sri Lanka','Comoros','Solomon Islands','Guinea Bissau',
//   'Rwanda','Namibia','Seychelles','Saint Lucia','Indonesia'
// ];


const VISA_FREE_COUNTRIES = [
    'Maldives','Nepal','Bhutan','Thailand','Malaysia','Antigua and Barbuda',
    'Jamaica','Barbados','Fiji','Micronesia','El Salvador',
    'Trinidad and Tobago','Senegal','Saint Kitts and Nevis','Saint Lucia',
    'Haiti','Gambia','Rwanda','Kazakhstan','Mauritius','Samoa','Dominica',
    'Philippines','Grenada','Saint Vincent and the Grenadines','Vanuatu',
    'Kiribati','Angola','Palau'
];

const STICKER_VISA_COUNTRIES = [
    'United States of America (USA)','Canada','Austria','South Korea','China','Japan','France',
    'Switzerland','Spain','Netherlands','Germany','Greece','Bulgaria',
    'Czech Republic','Portugal','Poland','Brazil','Belgium','Ireland',
    'Finland','Iceland','Croatia','Italy','Hungary','Sweden','Malta',
    'Estonia','Slovakia','Slovenia','Cyprus','Mexico','Algeria',
    'Lithuania','Uruguay','Ghana','Tunisia','Taiwan','Guatemala','Eritrea',
    'Denmark','Norway','Romania','Serbia','Bosnia and Herzegovina',
    'North Macedonia','Kosovo','Luxembourg','Liechtenstein','Latvia',
    'Monaco','San Marino','Andorra','Iran','Iraq','Afghanistan','Libya',
    'Sudan','Syria','Yemen','Turkmenistan','North Korea','Palestine',
    'Belize','Bahamas','Costa Rica','Panama','Venezuela','Honduras',
    'Nicaragua','Dominican Republic','Mali','Chad',
    'Democratic Republic of the Congo','Republic of the Congo',
    'Central African Republic','Burkina Faso','Eswatini','Namibia',
    'Solomon Islands'
];


const EVISA_COUNTRIES = [
    'Vietnam','Dubai (UAE)','Egypt','Hong Kong','Australia','United Kingdom (UK)',
    'Uzbekistan','Oman','Azerbaijan','Russia','Georgia','South Africa',
    'Sri Lanka','Ethiopia','Uganda','Kenya','Turkiye','New Zealand','Qatar',
    'Morocco','Mongolia','Armenia','Kyrgyzstan','Mozambique','Bangladesh',
    'Bahrain','Montenegro','Saudi Arabia','Papua New Guinea','Argentina',
    'Kuwait','Israel','Cuba','Tajikistan','Benin','Cameroon','Malawi',
    'Myanmar (Burma)','Gabon','Togo','South Sudan','Guinea','Moldova',
    'Equatorial Guinea','Chile','Nigeria','Niger','Sierra Leone','Djibouti',
    'Sao Tome and Principe','Belarus','Liberia','Colombia','Peru',
    'Suriname','Paraguay','Ecuador','Guyana','Albania','Singapore','Brunei',
    'Ukraine','Lesotho','Botswana',"Cote d’Ivoire"
];

const normalize = (name: string) =>
    name.toLowerCase().replace(/[^a-z]/g, '')

// SAME FILTER LOGIC
const filteredDestinations = computed(() => {
    const searchValue = search.value.toLowerCase().trim()

    return destinations.value.filter((destination: any) => {
        const name = destination.name

        const matchesSearch =
            searchValue === '' ||
            name.toLowerCase().includes(searchValue)

        // 🔥 KEY FIX: if typing → ignore visaType
        if (searchValue !== '') {
            return matchesSearch
        }

        let matchesVisaType = true
        if (visaType.value === 'all') {
            return true
        }

        const normalizedName = normalize(name)

        if (visaType.value === 'free') {
            matchesVisaType = VISA_FREE_COUNTRIES.some(
                country => normalize(country) === normalizedName
            )
        } else if (visaType.value === 'visa_on_arrival') {
            matchesVisaType = VISA_ON_ARRIVAL_COUNTRIES.some(
                country => normalize(country) === normalizedName
            )
        } else if (visaType.value === 'e-visas') {
            matchesVisaType = EVISA_COUNTRIES.some(
                country => normalize(country) === normalizedName
            )
        } else if (visaType.value === 'Sticker Visa') {
            matchesVisaType = STICKER_VISA_COUNTRIES.some(
                country => normalize(country) === normalizedName
            )
        }

        return matchesVisaType
    })
})

// COUNTS
const visaCounts = computed(() => {
    const counts = {
        all: destinations.value.length,
        free: 0,
        visa_on_arrival: 0,
        'e-visas': 0,
        'Sticker Visa': 0,
    }

    destinations.value.forEach((destination: any) => {
        const name = destination.name
        const normalizedName = normalize(name)

        if (
            VISA_FREE_COUNTRIES.some(
                country => normalize(country) === normalizedName
            )
        ) {
            counts.free++
        } 
        else if (
            VISA_ON_ARRIVAL_COUNTRIES.some(
                country => normalize(country) === normalizedName
            )
        ) {
            counts.visa_on_arrival++
        } 
        else if (
            EVISA_COUNTRIES.some(
                country => normalize(country) === normalizedName
            )
        ) {
            counts['e-visas']++
        } 
        else if (
            STICKER_VISA_COUNTRIES.some(
                country => normalize(country) === normalizedName
            )
        ) {
            counts['Sticker Visa']++
        }
    })

    return counts
})

// EVENTS
const onSearchInput = () => {
    showDropdown.value =
        search.value.trim().length > 0 || visaType.value !== 'all'
}

const selectDestination = (destination: any) => {
    showDropdown.value = false
    router.visit(countryShow.url(destination.slug))
}

watch(visaType, () => {
    showDropdown.value =
        search.value.trim().length > 0 || visaType.value !== 'all'
})

const handleClickOutside = (event: MouseEvent) => {
    if (
        searchBoxRef.value &&
        !searchBoxRef.value.contains(event.target as Node)
    ) {
        showDropdown.value = false
    }
}

onMounted(() => {
    document.addEventListener('click', handleClickOutside)
})

onBeforeUnmount(() => {
    document.removeEventListener('click', handleClickOutside)
})
</script>

<style scoped>
@keyframes fadeInUp {
    from {
        opacity: 0;
        transform: translateY(30px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.animate-fade-in-up-delay {
    opacity: 0;
    animation: fadeInUp 0.8s ease forwards;
    animation-delay: 0.3s;
}

.search-glow:hover {
    box-shadow:
        0 10px 30px rgba(99, 102, 241, 0.15),
        0 0 0 4px rgba(99, 102, 241, 0.05);
}
</style>
