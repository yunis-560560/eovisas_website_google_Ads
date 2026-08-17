<template>
    <Toast />
    <div class="text-center mt-10" v-if="countryData.visa_types && countryData.visa_types.length > 0" id="apply-now">
        <h2 class="text-3xl font-semibold mb-4">
            {{ countryData.heading }}
        </h2>
        <p class="text-gray-600 text-lg lg:w-xl mx-auto">
            {{ countryData.description }}
        </p>
    </div>

    <div class="mt-10 lg:mt-20" v-if="countryData.visa_types && countryData.visa_types.length > 0">
        <h2 class="text-2xl font-semibold mb-4 flex items-center gap-2">
            <span>
                <!-- SVG Icon -->
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <!-- Your SVG paths here -->
                </svg>
            </span>
            Select visa categories
        </h2>

        <div class="flex gap-5 flex-col lg:flex-row lg:gap-10">
            <div v-for="visa in filteredVisaCards" :key="visa.type" class="w-full lg:w-1/3 relative lg:mb-30 cursor-pointer" @click="handleVisaClick(visa.type, country?.visa_types_data[visa.type] || 'student')">
                <img :src="visa.image" class="w-full" :alt="visa.title" />
                <div
                    class="p-5 shadow bg-white text-black rounded-lg flex justify-between items-center lg:absolute top-80 left-5">
                    <div style="min-height:140px;">
                        <h3 class="flex items-center justify-between text-xl font-semibold mb-2">
                            {{ visa.title }}
                            {{
                                country.name === 'United States of America (USA)'
                                ? visa.title === 'Business Visa'
                                    ? '(B1)'
                                    : visa.title === 'Tourist Visa'
                                    ? '(B2)'
                                    : visa.title === 'Student Visa'
                                    ? '(F1)'
                                    : ''
                                : ''
                            }}

                            <span
                                v-if="visa.type !== 'student'"
                                class="text-lg font-semibold"
                            >
                                {{ Number(countryData.visa_fee) }}
                                {{ countryData.currency == 'USD' ? '$' : (countryData.currency == 'INR' ? '₹' : '') }}
                            </span>
                        </h3>
                        <p class="text-gray-600">
                            {{ visa.description }}
                        </p>
                    </div>
                    <div
                        @click.stop="handleVisaClick(visa.type, country?.visa_types_data[visa.type] || 'static_form')"
                        class="bg-white hover:bg-black text-black hover:text-white px-4 py-3 border border-gray-300 rounded-lg"
                    >
                        <i class="pi pi-arrow-up-right"></i>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <Dialog v-model:visible="dialogPreCheck" header="Visa Eligibility Check" modal class="p-dialog-custom mx-5">
        <div class="flex flex-col gap-6 text-center">
            <p class="text-lg font-medium">
                Do you have a valid visa:
            </p>

            <p class="text-primary-600 font-semibold">
                {{ currentVisaRequirement }}
            </p>

            <div class="flex gap-4 justify-center">
                <Button label="Yes" severity="success" @click="handlePreCheck(true)" />
                <Button label="No" severity="danger" @click="handlePreCheck(false)" />
            </div>
        </div>
    </Dialog>

    <Dialog v-model:visible="dialogVisible" header="Sign In or Sign Up" modal class="p-dialog-custom mx-5">
        <div class="flex flex-col gap-6">
            <p class="text-center text-lg font-medium">
                <span class="text-black">To continue,</span>
                <span class="text-primary-600 font-bold"> Sign In</span>
                <span class="text-black"> or</span>
                <span class="text-primary-600 font-bold"> Sign Up</span>
                <span class="text-black"> for a better experience.</span>
            </p>
            <div class="flex flex-col gap-3">
                <Button label="Sign In" severity="contrast"
                    class="!bg-primary-600 !text-white !font-semibold !py-3 !text-lg"
                    @click="() => router.visit(signIn.url())" />
                <Button label="Sign Up" severity="contrast"
                    class="!bg-primary-100 !text-primary-700 !font-semibold !py-3 !text-lg border border-primary-600"
                    @click="() => router.visit(signUp.url())" />
                <div class="text-center text-gray-500 text-sm my-2">or</div>
                <Button label="Continue as Guest" @click="continueAsGuest"
                    class="!bg-white !text-gray-700 !border !border-gray-300 !py-2" />
            </div>
        </div>
    </Dialog>

    <Dialog v-model:visible="dialogChecklist" header="Visa Checklist" modal class="p-dialog-custom mx-5">
        <div class="flex flex-col gap-6">
            <p class="text-center font-medium">
                Please fill out the checklist to proceed with your visa application.
            </p>
            <form @submit.prevent="submitChecklist" class="space-y-4">
                <div>
                    <label for="name" class="block text-sm font-medium text-gray-700 mb-1">Name</label>
                    <InputText v-model="checklistForm.name" id="name" type="text" class="w-full" />
                    <span class="text-red-500 text-sm">{{ checklistError.name }}</span>
                </div>
                <div>
                    <label for="email" class="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <InputText v-model="checklistForm.email" id="email" type="email" class="w-full" />
                    <span class="text-red-500 text-sm">{{ checklistError.email }}</span>
                </div>
                <div>
                    <label for="phone" class="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                    <InputGroup class="mt-2">
                        <div class="flex items-stretch" style="width: 20%;">
                            <Select v-model="selectedCountry" :options="countries" filter optionLabel="phoneCode"
                                placeholder="Select a Country" class="rounded-r-none"
                                style="border-top-right-radius: 0; border-bottom-right-radius: 0;">
                                <!-- Selected Value -->
                                <template #value="slotProps">
                                    <div v-if="slotProps.value" class="flex items-center h-[100%]">
                                        <img :alt="slotProps.value.name"
                                            :src="`https://flagcdn.com/w40/${slotProps.value.code.toLowerCase()}.png`"
                                            class="mr-2" style="width:25px" />
                                    </div>
                                    <span v-else>{{ slotProps.placeholder }}</span>
                                </template>

                                <!-- Dropdown Options -->
                                <template #option="slotProps">
                                    <div class="flex items-center">
                                        <img :alt="slotProps.option.name"
                                            :src="`https://flagcdn.com/w40/${slotProps.option.code.toLowerCase()}.png`"
                                            class="mr-2" style="width: 18px" />
                                        <div>{{ slotProps.option.phoneCode }}</div>
                                    </div>
                                </template>
                            </Select>
                        </div>
                        <InputText id="phoneInput" v-model.trim="checklistForm.phone" size="large"
                            placeholder="Phone Number" />

                    </InputGroup>
                    <span class="text-red-500 text-sm">{{ checklistError.phone }}</span>
                </div>
                <Button label="Download Checklist" severity="contrast"
                    class="!bg-primary-600 !text-white !font-semibold !py-3 !text-lg w-full" type="submit" />
            </form>
        </div>
    </Dialog>

    <Dialog v-model:visible="thanksForDownloading" header="Thank You!" modal class="p-dialog-custom mx-5">
        <div class="flex flex-col gap-6 items-center">
            <i class="pi pi-check-circle text-green-500 text-5xl mb-2"></i>
            <h3 class="text-2xl font-semibold text-primary-700 mb-2">Checklist Downloaded!</h3>
            <p class="text-center text-lg font-medium text-gray-700">
                Thank you for downloading the checklist.<br>
                We hope it helps you in your visa application process.
            </p>
            <div class="bg-primary-50 rounded-lg p-4 w-full flex flex-col gap-2 items-center">
                <div class="flex items-center gap-2">
                    <i class="pi pi-envelope text-primary-600"></i>
                    <span class="font-semibold">Email:</span>
                    <span>{{ siteSettings.contactEmails.join(', ') || 'N/A' }}</span>
                </div>
                <div class="flex items-center gap-2">
                    <i class="pi pi-phone text-primary-600"></i>
                    <span class="font-semibold">Phone:</span>
                    <span>{{ siteSettings.contactNumbers || 'N/A' }}</span>
                </div>
            </div>
            <Link href="/about#contact" class="text-primary-600 font-semibold text-center">
                <Button label="Contact Us" severity="contrast" icon="pi pi-info-circle" />
            </Link>
        </div>
    </Dialog>

    <Dialog v-model:visible="dialogInquiryForm" header="Visa Inquiry" modal class="p-dialog-custom w-[90vw] md:w-[500px]">
        <div class="flex flex-col gap-4">
            <p class="text-gray-600 mb-2">Please fill out the form below to inquire about the {{ pendingVisaTitle }} for {{ countryData.name }}.</p>
            <form @submit.prevent="submitInquiry" class="space-y-4">
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Name <span class="text-red-500">*</span></label>
                    <InputText v-model="inquiryForm.name" class="w-full" required />
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Mobile Number <span class="text-red-500">*</span></label>
                    <InputText v-model="inquiryForm.mobile" type="tel" class="w-full" required />
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Email <span class="text-red-500">*</span></label>
                    <InputText v-model="inquiryForm.email" type="email" class="w-full" required />
                </div>
                <div ref="countryDropdownRef" class="relative">
                    <label class="block text-sm font-medium text-gray-700 mb-1">Country to Travel <span class="text-red-500">*</span></label>
                    <div class="relative">
                        <input
                            type="text"
                            v-model="countrySearch"
                            @input="onCountrySearchInput"
                            @focus="showCountryDropdown = true"
                            @keydown.down.prevent="highlightedCountryIndex = Math.min(highlightedCountryIndex + 1, filteredInquiryCountries.length - 1)"
                            @keydown.up.prevent="highlightedCountryIndex = Math.max(highlightedCountryIndex - 1, 0)"
                            @keydown.enter.prevent="selectInquiryCountry(filteredInquiryCountries[highlightedCountryIndex])"
                            @keydown.escape="showCountryDropdown = false"
                            placeholder="Search country..."
                            class="w-full border border-gray-300 rounded-md px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                            required
                            autocomplete="off"
                        />
                        <span v-if="countrySearch" @click="clearCountrySearch" class="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-gray-400 hover:text-gray-600 text-xs">✕</span>
                    </div>
                    <!-- Dropdown Results -->
                    <ul
                        v-if="showCountryDropdown && filteredInquiryCountries.length > 0"
                        class="absolute z-50 w-full bg-white border border-gray-200 rounded-md shadow-lg mt-1 max-h-52 overflow-y-auto"
                    >
                        <li
                            v-for="(dest, idx) in filteredInquiryCountries"
                            :key="dest.slug"
                            @click="selectInquiryCountry(dest)"
                            class="px-3 py-2 cursor-pointer text-sm flex items-center gap-2 transition-colors"
                            :class="idx === highlightedCountryIndex ? 'bg-primary-50 text-primary-700' : 'hover:bg-gray-100'"
                        >
                            <span>{{ dest.name }}</span>
                        </li>
                    </ul>
                    <div
                        v-if="showCountryDropdown && countrySearch.trim() && filteredInquiryCountries.length === 0"
                        class="absolute z-50 w-full bg-white border border-gray-200 rounded-md shadow-lg mt-1 px-3 py-2 text-sm text-gray-500"
                    >
                        No destinations found
                    </div>
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Visa Type <span class="text-red-500">*</span></label>
                    <select
                        v-model="inquiryForm.visaType"
                        required
                        class="w-full border border-gray-300 rounded-md px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white"
                    >
                        <option value="" disabled>Select visa type</option>
                        <option value="Business Visa">Business Visa</option>
                        <option value="Tourist Visa">Tourist Visa</option>
                        <option value="Student Visa">Student Visa</option>
                    </select>
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Date of Travel <span class="text-red-500">*</span></label>
                    <DatePicker v-model="inquiryForm.travelDate" class="w-full" showIcon iconDisplay="input" required />
                </div>
                <div class="flex gap-4 mt-6">
                    <Button type="submit" label="Submit" :loading="isSubmitting" severity="contrast" class="w-full !bg-primary-600 !text-white" />
                    <a :href="`tel:${siteSettings.contactNumbers}`" class="w-full block">
                        <Button type="button" label="Inquiry Call" icon="pi pi-phone" severity="secondary" class="w-full" />
                    </a>
                </div>
            </form>
        </div>
    </Dialog>
</template>

<script setup lang="ts">
import { Link, router, useForm, usePage, incrementHappyClients } from '@inertiajs/vue3';
import { computed, onBeforeMount, onMounted, onBeforeUnmount, ref } from 'vue';
import generateApplicationToken from '../../../../routes/generate-application-token';
import signUp from '../../../../routes/register';
import signIn from '../../../../routes/login';
import downloadChecklist from '../../../../routes/countries/download-checklist';
import student from '../../../../routes/country-student';
import { useToast } from 'primevue/usetoast';
const toast = useToast();

const selectedCountry = ref();
const thanksForDownloading = ref(false);
const countries = ref([]);
interface SiteSettings {
    contactEmails: string[];
    contactNumbers: string;
    [key: string]: any;
}

const siteSettings = computed<SiteSettings>(() => {
    const settings = usePage().props.siteSettings || {};
    return {
        contactEmails: Array.isArray(settings.contactEmails) ? settings.contactEmails : [],
        contactNumbers: typeof settings.contactNumbers === 'string' ? settings.contactNumbers : '',
        ...settings
    };
});

const SPECIAL_VISA_COUNTRIES = {
    'Turkiye': 'US/UK/Schengen/Ireland (must be used at least once)',
    'United Arab Emirates': 'USA/Green Card/UK/EU residence',
    'Qatar': 'USA/Green Card/UK/EU residence',
    'Oman': 'USA/UK/Schengen',
    'Bahrain': 'USA/UK/Schengen',
    'Armenia': 'USA/Schengen',
    'Antigua and Barbuda': 'USA visa'
};

const dialogPreCheck = ref(false);
const currentVisaRequirement = ref('');
const pendingVisaType = ref('');
const pendingApplyType = ref('');

const dialogInquiryForm = ref(false);
const pendingVisaTitle = ref('');
const inquiryForm = ref({
    name: '',
    mobile: '',
    email: '',
    country: '',
    visaType: '',
    travelDate: null
});

// ── Country-to-Travel searchable dropdown ──────────────────────────────────
const countrySearch = ref('');
const showCountryDropdown = ref(false);
const highlightedCountryIndex = ref(0);
const countryDropdownRef = ref<HTMLElement | null>(null);

// Source of truth: all destinations already loaded by the website
const allDestinations = computed(() => {
    const dests = usePage().props.destinations as Array<{ name: string; slug: string }> | null;
    return Array.isArray(dests) ? dests : [];
});

// Correct, case-insensitive, partial-match filtering
const filteredInquiryCountries = computed(() => {
    const normalizedSearch = countrySearch.value.trim().toLowerCase();
    if (!normalizedSearch) return allDestinations.value;
    return allDestinations.value.filter(dest =>
        dest.name.toLowerCase().includes(normalizedSearch)
    );
});

const onCountrySearchInput = () => {
    showCountryDropdown.value = true;
    highlightedCountryIndex.value = 0;
    // Clear selection if user is typing something new
    inquiryForm.value.country = '';
};

const selectInquiryCountry = (dest: { name: string; slug: string } | undefined) => {
    if (!dest) return;
    inquiryForm.value.country = dest.name;
    countrySearch.value = dest.name;
    showCountryDropdown.value = false;
    highlightedCountryIndex.value = 0;
};

const clearCountrySearch = () => {
    countrySearch.value = '';
    inquiryForm.value.country = '';
    showCountryDropdown.value = false;
};

const handleCountryClickOutside = (event: MouseEvent) => {
    if (countryDropdownRef.value && !countryDropdownRef.value.contains(event.target as Node)) {
        showCountryDropdown.value = false;
    }
};

// 🔗 Paste your Google Apps Script Web App URL here
const GOOGLE_SHEET_URL = 'https://script.google.com/macros/s/AKfycbycGUiDF8sFg2MiHrwSjQ90E8-EX5IzKaoHTSF0cgRsCkKAufGDWl6Q5psPYDTVVxvx/exec';

const isSubmitting = ref(false);

const submitInquiry = async () => {
    // Fallback if they typed a country but didn't select from dropdown
    if (!inquiryForm.value.country && countrySearch.value) {
        inquiryForm.value.country = countrySearch.value;
    }

    if (!inquiryForm.value.country) {
        toast.add({
            severity: 'warn',
            summary: 'Missing Field',
            detail: 'Please select a country to travel.',
            life: 3000
        });
        return;
    }

    if (!inquiryForm.value.visaType) {
        toast.add({
            severity: 'warn',
            summary: 'Missing Field',
            detail: 'Please select a visa type.',
            life: 3000
        });
        return;
    }

    // Format travel date nicely
    const rawDate = inquiryForm.value.travelDate;
    let travelDateFormatted = '';
    if (rawDate) {
        try {
            travelDateFormatted = new Date(rawDate).toLocaleDateString('en-IN', { day: '2-digit', month: '2-digit', year: 'numeric' });
        } catch (e) {
            travelDateFormatted = String(rawDate);
        }
    }

    const payload = {
        name:       inquiryForm.value.name,
        mobile:     inquiryForm.value.mobile,
        email:      inquiryForm.value.email,
        country:    inquiryForm.value.country,
        visaType:   inquiryForm.value.visaType,
        travelDate: travelDateFormatted
    };

    const params = new URLSearchParams(payload);
    
    isSubmitting.value = true;

    try {
        await fetch(`${GOOGLE_SHEET_URL}?${params.toString()}`, {
            method: 'GET',
            mode: 'no-cors'
        });

        incrementHappyClients();
        toast.add({
            severity: 'success',
            summary: 'Success',
            detail: 'Inquiry submitted successfully. Our team will contact you soon.',
            life: 4000
        });
        
        dialogInquiryForm.value = false;
        inquiryForm.value = {
            name: '',
            mobile: '',
            email: '',
            country: '',
            visaType: '',
            travelDate: null
        };
        countrySearch.value = '';
        showCountryDropdown.value = false;
    } catch (err) {
        toast.add({
            severity: 'error',
            summary: 'Error',
            detail: 'Failed to submit inquiry. Please try again.',
            life: 4000
        });
    } finally {
        isSubmitting.value = false;
    }
};


onMounted(() => {
    document.addEventListener('click', handleCountryClickOutside);
});

onBeforeUnmount(() => {
    document.removeEventListener('click', handleCountryClickOutside);
});

onBeforeMount(async () => {
    try {
        const response = await fetch(
            'https://api.restcountries.com/countries/v5?q=india',
            {
                headers: {
                    Authorization:
                        'Bearer rc_live_ff61b7cd98044786a9146698c99402f6'
                }
            }
        );

        const result = await response.json();
        const parsed = result.data.objects.map((c) => ({
            name: c.names.common,
            code: c.codes.alpha_2,
            phoneCode: c.calling_codes?.length
                ? `+${c.calling_codes[0]}`
                : '',
            countryCode: c.codes.alpha_2
        }))
            .filter((c: any) => c.phoneCode)
            .sort((a: any, b: any) => a.name.localeCompare(b.name));
        countries.value = parsed;
        const defaultCountryCode = '+91';
        selectedCountry.value = parsed.find((c: any) => c.phoneCode === defaultCountryCode);
    } catch (err) {
        console.error('Failed to load countries:', err);
    }
});

const props = defineProps({
    country: {
        type: Object,
        required: true,
    },
});

const countryData = computed(() => props.country);
interface AuthUser {
    name?: string;
    email?: string;
    phone?: string;
}

const submitChecklist = () => {
    checklistForm.phone_code = selectedCountry.value ? selectedCountry.value.phoneCode : '';

    checklistForm.post(downloadChecklist.url({ uuid: countryData.value.uuid }), {
        onSuccess: () => {
            const downloadUrl = (usePage().props.flash as { url?: string })?.url;

            if (downloadUrl) {
                triggerDownload(downloadUrl);
                thanksForDownloading.value = true;
            }

            dialogChecklist.value = false;
            checklistForm.reset();
        },
    });
};

const triggerDownload = (url: string) => {
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', '');
    link.style.display = 'none';

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
};



const authUser = computed<AuthUser | null>(() => usePage().props.authUser || null);
const dialogVisible = ref(false);
const dialogChecklist = ref(false);
const selectedVisaType = ref('');
const selectedApplyType = ref('');

const checklistForm = useForm({
    visaType: '',
    'name': authUser.value ? authUser.value.name : '',
    'email': authUser.value ? authUser.value.email : '',
    'phone': authUser.value ? authUser.value.phone : '',
    'phone_code': '',
});


const checklistError = computed(() => {
    return checklistForm.errors as Record<string, string>;
});

const enabledType = computed(() => countryData.value.visa_types || []);

const visaCards = [
    {
        type: 'business',
        title: 'Business Visa',
        description: 'For professionals traveling for meetings, conferences, or business expansion. Get expert support for documentation and fast approvals.',
        image: 'https://eovisas.com/public-assets/images/business-visa-card-img.svg'
    },
    {
        type: 'tourist',
        title: 'Tourist Visa',
        description: 'Planning a vacation or visiting family? We help you secure your tourist visa smoothly with end-to-end guidance.',
        image: 'https://eovisas.com/public-assets/images/tourist-visa-card-img.svg'
    },
    {
        type: 'student',
        title: 'Student Visa',
        description: 'Pursue your education abroad with confidence. Get assistance with admissions, documentation, and visa approvals.',
        image: 'https://eovisas.com/public-assets/images/student-visa-card-img.svg'
    }
];

const filteredVisaCards = computed(() =>
    visaCards.filter(visa => enabledType.value.includes(visa.type))
);

const handleVisaClick = (visaType: string, applyType: string) => {
    const countryName = countryData.value.name;

    pendingVisaType.value = visaType;
    const visaCard = visaCards.find(v => v.type === visaType);
    pendingVisaTitle.value = visaCard?.title || visaType;
    // Pre-fill visa type from the clicked card
    inquiryForm.value.visaType = visaCard?.title || '';
    // Pre-fill with current country; user can change it via the searchable dropdown
    inquiryForm.value.country = countryName;
    countrySearch.value = countryName;
    showCountryDropdown.value = false;
    dialogInquiryForm.value = true;

    return; // Show the inquiry form and prevent default flow

    // ✅ Check if country needs pre-check
    if (visaType !== 'student' && SPECIAL_VISA_COUNTRIES[countryName]) {
        currentVisaRequirement.value = SPECIAL_VISA_COUNTRIES[countryName];
        pendingVisaType.value = visaType;
        pendingApplyType.value = applyType;

        dialogPreCheck.value = true;
        return;
    }

    // Existing logic
    if (applyType === 'checklist') {
        checklistForm.visaType = visaType;
        dialogChecklist.value = true;
        return;
    }

    if (!authUser.value) {
        selectedVisaType.value = visaType;
        selectedApplyType.value = applyType;
        dialogVisible.value = true;
        localStorage.setItem('redirect_after_login', window.location.href);
    } else {
        redirectToVisa(visaType, applyType);
    }
};

const handlePreCheck = (isEligible: boolean) => {
    dialogPreCheck.value = false;

    if (isEligible) {
        // ✅ Go to e-visa flow
        redirectToVisa(pendingVisaType.value, 'evisas');
    } else {
        // ❌ Open checklist
        checklistForm.visaType = pendingVisaType.value;
        dialogChecklist.value = true;
    }
};

const redirectToVisa = (visaType: string, applyType: string) => {
    const countryName = countryData.value.name;
    const slug = countryData.value.slug;

    // Student visa unavailable
    if (
        visaType === 'student' &&
        !countryData.value.has_universities
    ) {
        toast.add({
            severity: 'warn',
            summary: 'Unavailable',
            detail: 'Sorry currently we are not providing student visa for this country. Please text on WhatsApp, our team will contact you',
            life: 4000
        });

        return;
    }

    // ✅ SPECIAL: Student visa for special countries
    if (visaType === 'student' && SPECIAL_VISA_COUNTRIES[countryName]) {
        router.visit(`/country/${slug}/student`);
        return;
    }

    // Existing static form
    if (applyType == 'static_form') {
        router.visit(student.url({ slug }));
        return;
    }

    // Default flow
    router.visit(generateApplicationToken.url({
        countryuuId: countryData.value.uuid,
        visaType: visaType,
    }));
};

const continueAsGuest = () => {
    dialogVisible.value = false;
    redirectToVisa(selectedVisaType.value,  selectedApplyType.value);
};

const openInquiryForm = () => {
    const countryName = countryData.value.name;
    pendingVisaTitle.value = 'Visa';
    inquiryForm.value.visaType = '';
    inquiryForm.value.country = countryName;
    countrySearch.value = countryName;
    showCountryDropdown.value = false;
    dialogInquiryForm.value = true;
};

defineExpose({ openInquiryForm });
</script>


