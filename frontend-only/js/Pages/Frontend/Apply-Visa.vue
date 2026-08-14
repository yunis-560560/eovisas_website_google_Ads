<template>

    <Head>
        <title>Travel Visa Application Form</title>
        <meta name="description" content="Fill out the travel visa application form to apply for your visa." />
        <meta property="og:title" content="Travel Visa Application Form" />
        <meta property="og:description" content="Fill out the travel visa application form to apply for your visa." />
    </Head>
    <div class="flex flex-col min-h-screen">
        <div class="fixed top-[85px] md:top-[90px] left-0 right-0 z-20 bg-black text-white overflow-hidden py-3 shadow-md whitespace-nowrap">
            <div class="marquee whitespace-nowrap">

                <span class="mx-8">
                    ✈️ Apply for your E-visa or visa on arrival faster, easier, and fully online.
                </span>

                <span class="mx-8">
                    👨‍💼 8+ Years of Experience Team
                </span>

                <span class="mx-8">
                    🌍 High Visa Approval Success Rate
                </span>

                <span class="mx-8">
                    💬 24/7 Customer Support Available
                </span>

                <span class="mx-8">
                    🔒 100% Secure Payment Gateway
                </span>

                <span class="mx-8">
                    🛡️ Complete Privacy & Data Protection
                </span>

                <span class="mx-8">
                    💯 Customer Satisfaction Guaranteed
                </span>

                <span class="mx-8">
                    💸 Money Back Guarantee on Eligible Rejections
                </span>

                <!-- duplicate for seamless loop -->
                <span class="mx-8">
                    ✈️ Apply for your E-visa or visa on arrival faster, easier, and fully online.
                </span>

                <span class="mx-8">
                    ✈️ 8+ Years of Experience Team
                </span>

                <span class="mx-8">
                    🌍 High Visa Approval Success Rate
                </span>

                <span class="mx-8">
                    💬 24/7 Customer Support Available
                </span>

                <span class="mx-8">
                    🔒 100% Secure Payment Gateway
                </span>

                <span class="mx-8">
                    🛡️ Complete Privacy & Data Protection
                </span>

                <span class="mx-8">
                    💯 Customer Satisfaction Guaranteed
                </span>

                <span class="mx-8">
                    💸 Money Back Guarantee on Eligible Rejections
                </span>
            </div>
        </div>
        <Stepper v-model:value="activeStep" class="flex flex-col items-stretch w-full mt-10">
            <StepList class="flex justify-center items-center w-full max-w-4xl mx-auto mb-10 mt-10" :unstyled="true">
                <!-- Step 1: Photo -->
                <Step v-if="!isUSA && !isVisaOnArrivalCountry" v-slot="{ a11yAttrs }" asChild :value="getStepValue('photo')">
                    <div class="flex flex-col items-center flex-1" v-bind="a11yAttrs.root">
                        <button @click="activeStep = getStepValue('photo')" v-bind="a11yAttrs.header" class="focus:outline-none">
                            <div class="flex items-center justify-center w-8 h-8 rounded-full border-2 transition-all duration-200"
                                :class="activeStep > getStepValue('photo') ? 'bg-black border-black' : activeStep === getStepValue('photo') ? 'bg-white border-gray-400' : 'bg-white border-gray-300'">
                                <span v-if="activeStep > getStepValue('photo')" class="text-white text-base">&#10003;</span>
                                <span v-else class="text-gray-500 text-xs font-semibold">{{ (visibleSteps.indexOf('photo') + 1).toString().padStart(2, '0') }}</span>
                            </div>
                        </button>
                        <span class="mt-2 font-bold text-sm"
                            :class="activeStep >= 1 ? 'text-black' : 'text-gray-500'">Photo</span>
                    </div>
                </Step>

                <!-- Connector 1 -->
                <div v-if="!isUSA && !isVisaOnArrivalCountry" class="h-1 flex-1 mx-1 transition-all duration-200"
                    :class="activeStep > 1 ? 'bg-black opacity-100' : 'bg-gray-300 opacity-40'">
                </div>

                <!-- Step 2: Passport -->
                <Step v-if="!isUSA" v-slot="{ a11yAttrs }" asChild :value="passportStep">
                    <div class="flex flex-col items-center flex-1" v-bind="a11yAttrs.root">
                        <button @click="activeStep = passportStep" v-bind="a11yAttrs.header"
                            :disabled="activeStep < passportStep" class="focus:outline-none">
                            <div class="flex items-center justify-center w-8 h-8 rounded-full border-2 transition-all duration-200"
                                :class="activeStep > passportStep ? 'bg-black border-black' : activeStep === passportStep ? 'bg-white border-gray-400' : 'bg-white border-gray-300'">
                                <span v-if="activeStep > passportStep" class="text-white text-base">&#10003;</span>
                                <span v-else class="text-gray-500 text-xs font-semibold">{{ (visibleSteps.indexOf('passport') + 1).toString().padStart(2, '0') }}</span>
                            </div>
                        </button>
                        <span class="mt-2 font-bold text-sm"
                            :class="activeStep >= passportStep ? 'text-black' : 'text-gray-500'">Passport</span>
                    </div>
                </Step>

                <!-- Connector 2 -->
                <div v-if="!isUSA" class="h-1 flex-1 mx-1 transition-all duration-200"
                    :class="activeStep > 2 ? 'bg-black opacity-100' : 'bg-gray-300 opacity-40'">
                </div>

                <!-- Step 3: Review -->
                <Step v-slot="{ a11yAttrs }" asChild :value="reviewStep">
                    <div class="flex flex-col items-center flex-1" v-bind="a11yAttrs.root">
                        <button @click="activeStep = reviewStep" v-bind="a11yAttrs.header"
                            :disabled="activeStep < reviewStep" class="focus:outline-none">
                            <div class="flex items-center justify-center w-8 h-8 rounded-full border-2 transition-all duration-200"
                                :class="activeStep > reviewStep ? 'bg-black border-black' : activeStep === reviewStep ? 'bg-white border-gray-400' : 'bg-white border-gray-300'">
                                <span v-if="activeStep > reviewStep" class="text-white text-base">&#10003;</span>
                                <span v-else class="text-gray-500 text-xs font-semibold">{{ (visibleSteps.indexOf('review') + 1).toString().padStart(2, '0') }}</span>
                            </div>
                        </button>
                        <span class="mt-2 font-bold text-sm"
                            :class="activeStep >= reviewStep ? 'text-black' : 'text-gray-500'">Review</span>
                    </div>
                </Step>

                <!-- Connector 3 -->
                <div class="h-1 flex-1 mx-1 transition-all duration-200"
                    :class="activeStep > reviewStep ? 'bg-black opacity-100' : 'bg-gray-300 opacity-40'">
                </div>

                <!-- Step 4: Checkout -->
                <Step v-slot="{ a11yAttrs }" asChild :value="checkoutStep">
                    <div class="flex flex-col items-center flex-1" v-bind="a11yAttrs.root">
                        <button @click="activeStep = checkoutStep" v-bind="a11yAttrs.header"
                            :disabled="activeStep < checkoutStep" class="focus:outline-none">
                            <div class="flex items-center justify-center w-8 h-8 rounded-full border-2 transition-all duration-200"
                                :class="activeStep > checkoutStep ? 'bg-black border-black' : activeStep === checkoutStep ? 'bg-white border-gray-400' : 'bg-white border-gray-300'">
                                <span v-if="activeStep > checkoutStep" class="text-white text-base">&#10003;</span>
                                <span v-else class="text-gray-500 text-xs font-semibold">{{ (visibleSteps.indexOf('checkout') + 1).toString().padStart(2, '0') }}</span>
                            </div>
                        </button>
                        <span class="mt-2 font-bold text-sm"
                            :class="activeStep >= checkoutStep ? 'text-black' : 'text-gray-500'">Checkout</span>
                    </div>
                </Step>

                <!-- Connector 4 -->
                <div class="h-1 flex-1 mx-1 transition-all duration-200"
                    :class="activeStep > checkoutStep ? 'bg-black opacity-100' : 'bg-gray-300 opacity-40'">
                </div>

                <!-- Step 5: Thank You -->
                <Step v-slot="{ a11yAttrs }" asChild :value="thankyouStep">
                    <div class="flex flex-col items-center flex-1" v-bind="a11yAttrs.root">
                        <button @click="activeStep = thankyouStep" v-bind="a11yAttrs.header"
                            :disabled="activeStep < thankyouStep" class="focus:outline-none">
                            <div class="flex items-center justify-center w-8 h-8 rounded-full border-2 transition-all duration-200"
                                :class="activeStep > thankyouStep ? 'bg-black border-black' : activeStep === thankyouStep ? 'bg-white border-gray-400' : 'bg-white border-gray-300'">
                                <span v-if="activeStep > thankyouStep" class="text-white text-base">&#10003;</span>
                                <span v-else class="text-gray-500 text-xs font-semibold">{{ (visibleSteps.indexOf('thankyou') + 1).toString().padStart(2, '0') }}</span>
                            </div>
                        </button>
                        <span class="mt-2 font-bold text-sm"
                            :class="activeStep >= thankyouStep ? 'text-black' : 'text-gray-500'">Thank You</span>
                    </div>
                </Step>
            </StepList>

            <StepPanels class="w-full">
                <StepPanel v-if="visibleSteps.includes('photo')" :value="photoStep">
                    <Photo 
                        ref="profileimg" 
                        :profileImage="application.profileImage"
                    />
                </StepPanel>
                <StepPanel v-if="visibleSteps.includes('passport')" :value="passportStep">
                    <PassportUpload 
                        ref="passport"
                        :passportFront="application.passportFront"
                        :passportBack="application.passportBack"
                        />
                </StepPanel>
                <StepPanel v-if="visibleSteps.includes('review')" :value="reviewStep">
                    <Suspense>
                        <TravelForm 
                            :profileImage="finalProfileImage"
                            :passportFront="finalPassportFront"
                            :passportFrontResponse="passportResponse"
                            :passportBack="finalPassportBack"
                            />
                    </Suspense>
                </StepPanel>
                <StepPanel :value="checkoutStep">
                    <div
                        class="flex flex-col md:flex-row items-center justify-center flex-grow py-10 space-y-8 md:space-y-0 md:space-x-12 rounded-xl">
                        <!-- Left: Payment Summary -->
                        <div class="w-full max-w-sm bg-white rounded-xl shadow-md p-8 space-y-6 border border-gray-200">
                            <!-- <h2 class="text-2xl font-semibold text-gray-800 mb-2">Applicant Details</h2> -->
                            <div 
                                v-for="(app, index) in applicationsList" 
                                :key="app.id"
                                class="space-y-2 border-b pb-3"
                            >
                                <div class="flex justify-between text-gray-700">
                                    <span>Applicant</span>
                                    <span>{{ app.applicant_name }}</span>
                                </div>

                                <div class="flex justify-between text-gray-700">
                                    <span>Country</span>
                                    <span>{{ app.country }}</span>
                                </div>

                                <div class="flex justify-between text-gray-700">
                                    <span>Application Fee</span>
                                    <span>₹ {{ app.amount }}</span>
                                </div>

                                <div class="text-right">
                                    <button 
                                        @click="removeApplication(index, app.id)" 
                                        class="text-red-500 text-sm"
                                    >
                                        Remove
                                    </button>
                                </div>
                            </div>
                            <hr>
                            <div class="">
                                <button 
                                    @click="addApplicant"
                                    class="bg-black text-white w-full text-center py-2"
                                    :disabled="applicationsList.length >= 5"
                                    :class="applicationsList.length >= 5 ? 'opacity-50' : ''"
                                >
                                    Add Applicant
                                </button>
                            </div>
                        </div>
                         
                        <!-- Right: Payment Action -->
                        <div class="w-full max-w-md flex flex-col items-center space-y-6">
                            <h3 class="text-xl font-semibold text-gray-800">Proceed to Payment</h3>
                            <p class="text-center text-gray-600 max-w-md">
                                Please review your application fee details and proceed to secure payment via Razorpay to
                                complete your visa application process.
                            </p>
                            <div class="flex justify-between text-gray-900 font-bold text-lg">
                                <span>Total</span>
                                <span>₹ {{ totalAmount }}</span>
                            </div>
                            <Button label="Pay Now with Razorpay" severity="contrast"
                                class="bg-lime-500 hover:bg-lime-600 text-white font-semibold px-8 py-3 rounded-lg shadow-lg transition-transform transform hover:scale-105 duration-200 w-full"
                                @click="makePayment" />
                            <p class="text-sm text-gray-500 text-center max-w-xs">
                                You will be securely redirected to Razorpay to complete your payment.
                            </p>
                        </div>
                    </div>
                </StepPanel>
                <StepPanel :value="thankyouStep">
                    <div class="flex flex-col items-center justify-center h-full">
                        <h2 class="text-3xl font-bold mb-4">Thank You!</h2>
                        <p class="text-lg text-gray-600 mb-6">Your application has been submitted successfully.</p>
                        <p class="text-gray-500">We will review your application and get back to you shortly.</p>
                    </div>
                </StepPanel>
            </StepPanels>
        </Stepper>
    </div>
</template>
<script setup lang="ts">
import { computed, ref, watch, onMounted, nextTick } from 'vue';
import { provide } from 'vue'
import Photo from '../Components/Frontend/Visa-from/Photo.vue';
import PassportUpload from '../Components/Frontend/Visa-from/PassportUpload.vue';
import TravelForm from '../Components/Frontend/Visa-from/TravelForm.vue';
import { useToast } from 'primevue';
const toast = useToast();
import applicationPaymentCheck from '../../routes/application/payment-check';
import FrontLayout from '@/Layouts/FrontLayout.vue';
import { usePage, Head, router } from '@inertiajs/vue3';
import axios from 'axios';

const application = computed(() => {
    return usePage().props.application as any;
});

const country = computed(() => {
    return usePage().props.country as any;
});

const otherApplications = computed(() => {
    return usePage().props.other_applications || [];
});

type ApplicationItem = {
    id: number;
    applicant_name: string;
    country: string;
    amount: number;
};

const applicationsList = ref<ApplicationItem[]>([]);

const removeApplication = (index: number, id: number) => {
    applicationsList.value.splice(index, 1);
};

const totalAmount = computed(() => {
    return applicationsList.value.reduce((sum, app) => {
        return sum + Number(app.amount || 0);
    }, 0);
});

onMounted(() => {
    const allApps = [
        {
            id: application.value.id,
            applicant_name: application.value.applicant_name,
            country: country.value.name,
            amount: application.value.payment_amount
        },
        ...otherApplications.value.map((app: any) => ({
            id: app.id,
            applicant_name: app.applicant_name,
            country: app.country?.name || '',
            amount: app.payment_amount
        }))
    ];

    applicationsList.value = allApps.slice(0, 10); // ✅ LIMIT HERE

    const app = application.value;

    const hasFormData =
        app?.form_data &&
        Array.isArray(app.form_data) &&
        app.form_data.length > 0;

    const hasProfileImage =
        app?.profileImage !== null &&
        app?.profileImage !== undefined &&
        app?.profileImage !== '';

    const hasPaid =
        app?.payment_status === 'paid';

    const hasPassport =
        app?.passportFront &&
        app?.passportBack &&
        app.passportFront !== '' &&
        app.passportBack !== '';

    // if (hasFormData) {
    //     activeStep.value = checkoutStep.value;
    // } 
    // else if (hasPassport) {
    //     activeStep.value = reviewStep.value;
    // }
    if (hasPassport) {
        activeStep.value = reviewStep.value;
    }
    else if (hasProfileImage) {
        if(visibleSteps.value.includes('passport')) {
            activeStep.value = passportStep.value;
        } else {
            activeStep.value = reviewStep.value;
        }
        activeStep.value = passportStep.value;
    } 
    else if (hasPaid) {
        activeStep.value = thankyouStep.value;
    }
    else {
        if(visibleSteps.value.includes('photo')) {
            activeStep.value = photoStep.value;
        } else if(visibleSteps.value.includes('passport')) {
            activeStep.value = passportStep.value;
        } else {
            activeStep.value = reviewStep.value;
        }
    }
});

const isUSA = computed(() => {
    return country.value?.name === 'United States of America (USA)';
});

const activeStep = ref(1);
const currentStep = application.value?.current_step ? ref(application.value.current_step) : ref(0);

const reviewStep = computed(() => getStepValue('review') ?? 0);
const photoStep = computed(() => getStepValue('photo') ?? 0);
const passportStep = computed(() => getStepValue('passport') ?? 0);
const checkoutStep = computed(() => getStepValue('checkout') ?? 0);
const thankyouStep = computed(() => getStepValue('thankyou') ?? 0);

const getStepValue = (key: string) => {
    const step = steps.value.find(s => s.key === key);
    return step ? step.id : null;
};

const getStepNumber = (normalNumber: number) => {
    if (isUSA.value) {
        // USA flow starts from Review
        return normalNumber - 2;
    }

    if (isVisaOnArrivalCountry.value) {
        // Visa on Arrival removes Photo
        return normalNumber - 1;
    }

    return normalNumber;
};

const visibleSteps = computed(() => {
    const steps = [];

    if (!isUSA.value && !isVisaOnArrivalCountry.value) {
        steps.push('photo');
    }

    if (!isUSA.value) {
        steps.push('passport');
    }

    steps.push('review');
    steps.push('checkout');
    steps.push('thankyou');

    return steps;
});

const addApplication = (newApp: ApplicationItem) => {
    if (applicationsList.value.length >= 10) {
        toast.add({
            severity: 'error',
            summary: 'Limit Reached',
            detail: 'You can only add maximum 10 applications.',
            life: 3000
        });
        return;
    }

    applicationsList.value.push(newApp);
};


watch(
    () => country.value,
    (val) => {
        if (!val) return;

        // USA starts directly at Review
        if (val.name === 'United States of America (USA)') {
            activeStep.value = 1;
        } else {
            activeStep.value = 1;
        }
    },
    { immediate: true }
);

watch(
    () => otherApplications.value,
    (apps) => {
        if (!apps || apps.length === 0) return;

        apps.forEach((app: any) => {
            const exists = applicationsList.value.some(a => a.id === app.id);

            if (!exists) {
                applicationsList.value.push({
                    id: app.id,
                    applicant_name: app.applicant_name,
                    country: app.country?.name || '',
                    amount: app.payment_amount
                });
            }
        });
    },
    { immediate: true }
);

watch(activeStep, async () => {

    await nextTick();

    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });

});

const RAZORPAY_KEY_ID = computed(() => {
    return usePage().props.RAZORPAY_KEY_ID as any;
});

const makePayment = async () => {

    const applicationIds = applicationsList.value.map(app => app.id);

    try {

        // ✅ STEP 1: CREATE GROUP ORDER (BACKEND CALL)
        const res = await axios.post('/create-group-order', {
            application_ids: applicationIds
        });

        if (!res.data.order_id) {
            throw new Error('Order creation failed');
        }

        const orderId = res.data.order_id;

        // ✅ STEP 2: OPEN RAZORPAY
        const options: any = {
            key: RAZORPAY_KEY_ID.value,
            amount: totalAmount.value * 100,
            currency: 'INR',
            name: 'Visa Application Fee',
            description: 'Payment for visa application',
            image: '/images/logo.png',

            order_id: orderId, // ✅ FIXED

            handler: function (response: any) {

                router.visit(applicationPaymentCheck.url(
                    {
                        applicationToken: application.value.token,
                    }
                ), {
                    method: 'post',
                    data: {
                        razorpay_payment_id: response.razorpay_payment_id,
                        razorpay_order_id: response.razorpay_order_id,
                        razorpay_signature: response.razorpay_signature,
                        application_ids: applicationIds
                    }
                });
            },

            prefill: {
                name: application.value.applicant_name,
                email: application.value.applicant_email,
                contact: application.value.applicant_phone,
            },
        };

        // @ts-ignore
        const razorpay = new window.Razorpay(options);

        razorpay.open();

    } catch (error) {
        toast.add({
            severity: 'error',
            summary: 'Error',
            detail: 'Unable to create payment order.',
            life: 3000
        });
    }
};

const triggerInput = (refElement: HTMLInputElement) => {
    if (refElement) {
        refElement.click();
    }
};
const imagevalidation = async (file: File | undefined, maxSizeInMB: number = 1): Promise<boolean> => {
    if (!file || !file.type.startsWith('image/')) {
        toast.add({
            severity: 'error',
            summary: 'Invalid File Type',
            detail: 'Please upload a valid image file.',
            life: 3000,
            group: 'br'
        });
        return false;
    }
    if (file.size > maxSizeInMB * 1024 * 1024) {
        toast.add({
            severity: 'error',
            summary: 'File Too Large',
            detail: `Please upload an image smaller than ${maxSizeInMB} MB.`,
            life: 3000,
            group: 'br'
        });
        return false;
    }
    return true;
};

const VISA_ON_ARRIVAL_COUNTRIES = [
    'Turkmenistan','Tajikistan','Uzbekistan','Kazakhstan','Russia',
    'American Samoa','Niue','Cook Islands','French Polynesia','North Korea',
    'Micronesia','Palau','Turkiye','Marshall Islands','Nauru','Tuvalu',
    'Kiribati','Solomon Islands','Papua New Guinea','Mongolia','Tonga',
    'Vanuatu','Samoa','Fiji','Timor-Leste','Bhutan','Nepal','Bangladesh',
    'Macau','Maldives','Myanmar','Sri Lanka','Hong Kong','Australia',
    'South Korea','Japan','China','Philippines','Brunei','Cambodia',
    'Indonesia','Taiwan','New Zealand','Malaysia','Thailand'
];

const isVisaOnArrivalCountry = computed(() => {
    return VISA_ON_ARRIVAL_COUNTRIES.includes(country.value?.name);
});

const addApplicant = () => {
    router.visit(`/generate-application-token/${country.value.uuid}/${application.value.visa_type}?adding_type=other`, {
        method: 'get',
    });
};

const NextStep = (key: string): void => {
    const step = getStepValue(key);
    if (step !== null && step !== undefined) {
        activeStep.value = step;
    }
};

const PreviousStep = (key: string): void => {
    const step = getStepValue(key);
    if (step !== null && step !== undefined) {
        activeStep.value = step;
    }
};

const steps = computed(() => {
    const arr = [];

    if (!isUSA.value && !isVisaOnArrivalCountry.value) {
        arr.push({ key: 'photo', id: 1 });
    }

    if (!isUSA.value) {
        arr.push({ key: 'passport', id: arr.length + 1 });
    }

    arr.push({ key: 'review', id: arr.length + 1 });
    arr.push({ key: 'checkout', id: arr.length + 1 });
    arr.push({ key: 'thankyou', id: arr.length + 1 });

    return arr;
});


interface ProfileImage {
    previewUrl?: string;
    passportBackPreview?: string;
    passportFrontPreview?: string;
    passportFrontResponse?: { type: string; card_no: string; issuer: string; date_of_expiry: string; first_name: string; last_name: string; date_of_birth: string } | null;
}

const profileimg = ref<ProfileImage | null>(null);
const passport = ref<ProfileImage | null>(null);
provide('NextStep', NextStep);
provide('PreviousStep', PreviousStep);
provide('triggerInput', triggerInput);
provide('imagevalidation', imagevalidation);
provide('currentStep', currentStep);
defineOptions({
    layout: FrontLayout,
});

const finalProfileImage = computed(() => {
  return profileimg.value?.previewUrl ?? application.value.profileImage;
});

const finalPassportFront = computed(() => {
  return passport.value?.passportFrontPreview ?? application.value.passportFront;
});

const finalPassportBack = computed(() => {
  return passport.value?.passportBackPreview ?? application.value.passportBack;
});

const passportResponse = computed(() => {
  return passport.value?.passportFrontResponse || null;
});

</script>
<style scoped>

.marquee {
    display: inline-flex;
    align-items: center;
    white-space: nowrap;
    width: max-content;

    animation: marqueeScroll 35s linear infinite;
}

.marquee span {
    display: inline-flex;
    align-items: center;
    white-space: nowrap;
    flex-shrink: 0;
}

.marquee:hover {
    animation-play-state: paused;
}

@keyframes marqueeScroll {
    0% {
        transform: translateX(0%);
    }

    100% {
        transform: translateX(-50%);
    }
}

</style>
