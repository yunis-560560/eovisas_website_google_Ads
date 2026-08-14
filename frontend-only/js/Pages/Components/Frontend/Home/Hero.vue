<template>
    <div class="flex flex-col items-center justify-center pt-5 pb-5 lg:pt-20 lg:pb-10 container mx-auto">
        <!-- Google Review Badge -->
        <!-- <div class="flex items-center gap-2 px-5 py-3 rounded-full mb-6"
            style="background: linear-gradient(90deg, #2e3c5d 0%, #6a5acd 100%); min-width: 180px;">
            <span class="text-xs text-white font-medium">Google:</span>
            <div class="flex items-center space-x-0.5">
                <span v-for="star in 5" :key="star" class="text-white">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                        <path
                            d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.37 2.448a1 1 0 00-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.37-2.448a1 1 0 00-1.175 0l-3.37 2.448c-.784.57-1.838-.197-1.54-1.118l1.287-3.957a1 1 0 00-.364-1.118L2.05 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.957z" />
                    </svg>
                </span>
            </div>
            <span class="text-xs text-white font-medium">(4.8)</span>
        </div> -->

        <!-- Heading -->
        <div class="text-center animate-fade-in-up w-full max-w-full overflow-hidden px-2">
            <span class="text-2xl sm:text-3xl md:text-5xl font-semibold text-[#16243D] leading-tight break-words px-4 block">
                The easiest way to get your visa approved
            </span>
            <p class="mt-4 mb-3 text-base md:text-xl text-gray-500 font-normal">
                <span class="typing-wrapper">
                    <span class="typing-text">
                        Apply for your e-Visa or visa on arrival faster, easier, and fully online.
                    </span>
                </span>
            </p>
        </div>

        <!-- Search Box -->
        <div ref="searchBoxRef" class="m-10 w-full max-w-2xl relative animate-fade-in-up-delay px-3">
            <div
                class="flex items-center gap-2 bg-white shadow-xl rounded-2xl px-4 sm:px-4 py-3 border border-gray-100 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 search-glow overflow-hidden"
            >

                <!-- Search Input -->
                <input
                    type="text"
                    placeholder="Search Destination"
                    v-model="search"
                    @input="onSearchInput"
                    class="flex-1 min-w-0 outline-none text-sm bg-transparent"
                />

                <!-- Dropdown Filter -->
                <select
                    v-model="visaType"
                    class="hidden sm:block mx-2 bg-transparent outline-none text-sm cursor-pointer max-w-[140px]"
                >
                    <option value="all">All Visa Types: {{ visaCounts.all }}</option>
                    <option value="Visa Free">Visa Free: {{ visaCounts['Visa Free']  }}</option>
                    <option value="visa_on_arrival">Visa on Arrival: {{ visaCounts['Visa on Arrival'] }}</option>
                    <option value="e-Visas">e-Visas: {{ visaCounts['e-Visas'] }}</option>
                    <option value="Sticker Visa">Sticker Visa: {{ visaCounts['Sticker Visa'] }}</option>
                </select>

                <!-- Search Icon -->
                <span class="text-black text-base sm:text-lg animate-pulse shrink-0">
                    🔍
                </span>

            </div>

            <!-- Dropdown Results -->
            <div v-if="showDropdown"
                class="bg-white shadow-xl rounded-b-2xl z-10 mt-1 max-h-60 overflow-y-auto border border-gray-200">
                
                <ul v-if="filteredDestinations.length > 0">
                    <li v-for="(destination, index) in filteredDestinations"
                        :key="index"
                        class="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                        @click="selectDestination(destination)">
                        {{ destination.name }}
                    </li>
                </ul>

                <ul v-else class="px-4 py-2 text-gray-500">
                    <li>No results found</li>
                </ul>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue';
import { router } from '@inertiajs/vue3';
import countryShow from '../../../../routes/country';

const search = ref('');
const showDropdown = ref(false);
const searchBoxRef = ref<HTMLElement | null>(null);

const visaType = ref<
'All' |
'Visa Free' |
'Visa on Arrival' |
'E-Visa' |
'Sticker Visa'
>('All');

const props = defineProps<{
    destinations: Array<{
        name: string;
        visa_fee: string | null;
        service_fee: string | null;
        processing_time: string;
        approval_time: string;
        rating: number;
        image: string;
        currency: string;
        slug: string;
        visa_type: 'Visa Free' | 'Visa on Arrival' | 'e-Visas' | 'Sticker Visa';
    }>;
}>();

// Filtered list based on search query
const filteredDestinations = computed(() => {

    const searchValue = search.value.toLowerCase().trim();

    return props.destinations.filter(destination => {

        const matchesSearch =
            searchValue === '' ||
            destination.name.toLowerCase().includes(searchValue);

        // Ignore filter while typing
        if (searchValue !== '') {
            return matchesSearch;
        }

        let matchesVisaType = true;

        if (visaType.value !== 'All') {

            matchesVisaType =
                destination.visa_type?.toLowerCase() ===
                visaType.value.toLowerCase();
        }

        return matchesSearch && matchesVisaType;
    });
});

const VISA_ON_ARRIVAL_COUNTRIES = [
    'Indonesia','Seychelles','Comoros','Madagascar','Tanzania','Zimbabwe',
    'Zambia','Bolivia','Jordan','Laos','Cambodia','Somalia','Guinea-Bissau',
    'Cabo Verde','Mauritania','Burundi','Marshall Islands','Tuvalu',
    'Tonga','Nauru','Timor Leste','Lebanon'
];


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
    'Democratic Republic of the Congo',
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
  name.toLowerCase().replace(/[^a-z]/g, '');

const visaCounts = computed(() => {

    return {
        all: props.destinations.length,

        'Visa Free': props.destinations.filter(
            d => d.visa_type === 'Visa Free'
        ).length,

        'Visa on Arrival': props.destinations.filter(
            d => d.visa_type === 'Visa on Arrival'
        ).length,

        'e-Visas': props.destinations.filter(
            d => d.visa_type === 'e-Visas'
        ).length,

        'Sticker Visa': props.destinations.filter(
            d => d.visa_type === 'Sticker Visa'
        ).length,
    };
});

// Show/hide dropdown based on input
const onSearchInput = () => {
    showDropdown.value = true;
};

// Handle destination selection
const selectDestination = (destination: { slug: string }) => {
    showDropdown.value = false;
    router.visit(countryShow.url(destination.slug));
};

watch(visaType, () => {
    showDropdown.value = true;
});

const missingVISA_ON_ARRIVAL = VISA_ON_ARRIVAL_COUNTRIES.filter(country =>
  !props.destinations.some(dest =>
    normalize(dest.name) === normalize(country)
  )
);
console.log("Missing VISA on Arrival Countries:", missingVISA_ON_ARRIVAL);

const missingEVisa = EVISA_COUNTRIES.filter(country =>
  !props.destinations.some(dest =>
    normalize(dest.name) === normalize(country)
  )
);
console.log("Missing EVisa Countries:", missingEVisa);

const missingVISA_FREE = VISA_FREE_COUNTRIES.filter(country =>
  !props.destinations.some(dest =>
    normalize(dest.name) === normalize(country)
  )
);
console.log("Missing VISA Free Countries:", missingVISA_FREE);

console.log("All Countries:", props.destinations.map(dest => dest.name));

const missingSTICKER_VISA = STICKER_VISA_COUNTRIES.filter(country =>
  !props.destinations.some(dest =>
    normalize(dest.name) === normalize(country)
  )
);
console.log("Missing Sticker Visa Countries:", missingSTICKER_VISA);

const handleClickOutside = (event: MouseEvent) => {
    if (
        searchBoxRef.value &&
        !searchBoxRef.value.contains(event.target as Node)
    ) {
        showDropdown.value = false;
    }
};

onMounted(() => {
    document.addEventListener('click', handleClickOutside);
});

onBeforeUnmount(() => {
    document.removeEventListener('click', handleClickOutside);
});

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

.animate-fade-in-up {
    animation: fadeInUp 0.8s ease forwards;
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

.typing-text {
    display: inline-block;
    overflow: hidden;

    white-space: nowrap;

    border-right: 2px solid #6366f1;

    max-width: 100%;

    width: 0;

    vertical-align: top;

    animation:
        typingLoop 6s steps(55, end) infinite,
        blinkCursor 0.8s infinite;
}

@media (max-width: 640px) {

    .typing-wrapper {
        width: 100%;
        overflow: hidden;
        display: block;
        padding: 0 10px;
        box-sizing: border-box;
    }

    .typing-text {
        font-size: 10px;
        max-width: 99%;
    }

}

.typing-wrapper {
    display: inline-block;
    text-align: left;
}

@keyframes typingLoop {
    0% {
        width: 0;
    }

    45% {
        width: min(100%, 52ch);
    }

    85% {
        width: min(100%, 56ch);
    }

    100% {
        width: 0;
    }
}

@keyframes blinkCursor {
    50% {
        border-color: transparent;
    }
}
</style>

