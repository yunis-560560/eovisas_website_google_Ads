<template>

    <Head>
        <title>Track Application</title>
        <meta name="description" content="Track your visa application status." />
    </Head>

    <div
        class="min-h-screen flex items-center justify-center p-4 bg-cover bg-center bg-no-repeat relative overflow-hidden"
        style="
            background-image: url('https://eovisas.com/public-assets/images/tracking-bg.png');
            background-size: cover;
            background-position: center;
            background-attachment: fixed;
        "
    >
        <div class="bg-white shadow-md rounded-xl p-8 w-full max-w-2xl space-y-8">
            <div class="text-center">
                <h1 class="text-3xl font-bold text-gray-800">Track Your Visa Application</h1>
                <p class="mt-2 text-gray-500">Get real-time updates on your application status.</p>
            </div>

            <!-- Input Box -->
            <div class="flex items-center lg:flex-row flex-col gap-4">
                <InputText v-model="tokenInput" type="text" placeholder="Enter Application Reference Number"
                    @keyup.enter="trackApplication" class="flex-1 w-full mr-2" />
                <Button @click="trackApplication" severity="contrast" label="Track Application" icon="pi pi-search"
                    iconPos="right" />
            </div>

            <!-- Stepper and Application Details -->
            <div v-if="application" class="space-y-6">

                <!-- Stepper -->
                <h3 class="text-lg font-semibold text-gray-700">Application Steps</h3>
                <div class="flex justify-between">
                    <div v-for="(step, index) in steps" :key="index"
                        class="flex flex-col items-center cursor-default pointer-events-none">
                        <span :class="[
                            'w-12 h-12 flex items-center justify-center rounded-full border-2 mb-2 text-xl transition-all duration-300',
                            {
                                'bg-black-600 text-black border-black-600': index < computedStep,
                                'bg-black-100 text-white-600 border-black-600': index === computedStep,
                                'border-gray-300 text-gray-400': index > computedStep
                            }
                        ]">
                            <i :class="step.icon"></i>
                        </span>
                        <span class="text-sm text-center text-gray-600 w-20">{{ step.label }}</span>
                    </div>
                </div>
                <div class="mt-4 flex flex-row justify-between items-center">
                    <!-- Applicant Info Card -->
                    <div class="flex flex-1 items-center gap-4">
                        <!-- User Image (circle) -->
                        <div class="flex flex-col items-center">
                            <img
                                v-if="application?.profileImage"
                                :src="application?.profileImage"
                                alt="Applicant Image"
                                class="w-16 h-16 rounded-full object-cover border border-gray-300"
                            />
                            <div v-else class="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center border border-gray-300">
                                <i class="pi pi-user text-gray-400 text-2xl"></i>
                            </div>
                        </div>
                        <div class="flex flex-col justify-center">
                            <span class="font-semibold text-gray-800 text-base">{{ application.applicant_name }}</span>
                            <span class="text-xs text-gray-500">Reference: <span class="font-mono">{{ application.token }}</span></span>
                        </div>
                    </div>

                    <!-- Country Info Card -->
                    <div class="flex flex-1 items-center gap-4">
                        <!-- Country Image (square) -->
                        <div class="flex flex-col items-center">
                            <img
                                v-if="application.country?.thumbnail"
                                :src="application.country.thumbnail"
                                alt="Country Image"
                                class="w-16 h-16 rounded-lg object-cover border border-gray-300"
                            />
                            <div v-else class="w-16 h-16 rounded-lg bg-gray-200 flex items-center justify-center border border-gray-300">
                                <i class="pi pi-globe text-gray-400 text-2xl"></i>
                            </div>
                        </div>
                        <div class="flex flex-col justify-center">
                            <span class="font-semibold text-gray-800 text-base">{{ application.country?.name }}</span>
                            <span class="text-xs text-gray-500">Visa Type: <span class="capitalize">{{ application.visa_type }}</span></span>
                            <span class="text-xs mt-1">
                                <span class="font-semibold"
                                    :class="{
                                        'text-green-600': application.status === 'approved' || application.status === 'completed',
                                        'text-yellow-600': application.status === 'pending',
                                        'text-red-600': application.status === 'rejected'
                                    }"
                                >
                                    Status: {{ application.status.charAt(0).toUpperCase() + application.status.slice(1) }}
                                </span>
                            </span>
                        </div>

                        <div class="flex flex-col justify-center">
                            <Button
                                v-if="application.document"
                                icon="pi pi-download"
                                class="p-button-text p-button-sm"
                                severity="help"
                                @click="openDownloadModal(application.document)"
                                v-tooltip.top="'Download Document'"
                            />
                        </div>
                    </div>
                </div>

                <!-- Continue Application Btn -->
                <div class="flex justify-center gap-4 mt-6">
                    <Link
                        :href="generateApplicationTokenUrl.url({ countryuuId: application.country?.uuid, visaType: application.visa_type }) + '?referralCode=' + (application.referral_code ? application.referral_code : application.token)">
                    <Button icon="pi pi-plus" iconPos="right"
                        :label="`Apply For Another ${(application.visa_type || '').charAt(0).toUpperCase() + (application.visa_type || '').slice(1)} Visa`"
                        severity="contrast" />
                    </Link>
                    <Link :href="applicationUrl.url({ applicationToken: application.token })"
                        v-if="application.status !== 'completed' && application.status !== 'rejected' && [0, 1].includes(application.current_step)">
                    <Button label="Continue Application" severity="contrast" icon="pi pi-arrow-up-right"
                        iconPos="right" />
                    </Link>
                </div>
            </div>

            <!-- If application not found -->
            <div v-else-if="searched" class="text-center text-red-500 font-medium mt-4">
                Application not found. Please check your reference number.
            </div>
        </div>
    </div>

    <Dialog v-model:visible="showDownloadModal" modal header="Download Document" :style="{ width: '400px' }">

        <div class="space-y-4">

            <p class="text-sm text-gray-600">
                Enter your passport number to download document
            </p>

            <InputText 
                v-model="passportNumber"
                placeholder="Enter Passport Number"
                class="w-full"
            />

            <p v-if="downloadError" class="text-red-500 text-sm">
                {{ downloadError }}
            </p>

            <div class="flex justify-end gap-2">
                <Button label="Cancel" severity="secondary" @click="showDownloadModal = false" />
                <Button label="Download" @click="verifyAndDownload" />
            </div>

        </div>

    </Dialog>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { usePage, Head, router, Link } from '@inertiajs/vue3';
import FrontLayout from '../../Layouts/FrontLayout.vue';
import trackApplicationurl from '../../routes/trackApplication';
import generateApplicationTokenUrl from '../../routes/generate-application-token';
import applicationUrl from '../../routes/application';
import type { ComputedRef } from 'vue';
import { useToast } from 'primevue';
const toast = useToast();

defineOptions({
    layout: FrontLayout
});

const application: ComputedRef<any> = computed(() => usePage().props.application);
const tokenInput = ref(application.value?.token || '');
const searched = ref(false);

const steps = [
    { label: 'Start', icon: 'pi pi-file' },
    { label: 'Form', icon: 'pi pi-pencil' },
    { label: 'Payment', icon: 'pi pi-credit-card' },
    { label: 'Done', icon: 'pi pi-check-circle' }
];

const computedStep = computed(() => {
    if (!application.value) return 0;
    const { status, current_step } = application.value;
    if (['rejected', 'completed', 'approved'].includes(status)) return 3;
    if ([0, 1, 2].includes(current_step)) return current_step;
    return 0;
});

const trackApplication = () => {
    if (!tokenInput.value) {
        toast.add({
            severity: 'error',
            summary: 'Error',
            detail: 'Please enter your application reference number.',
            life: 3000,
            group: 'br'
        });
        return;
    };
    searched.value = true;

    router.get(trackApplicationurl.url({ token: tokenInput.value }), {}, {
        preserveState: true,
        preserveScroll: true,
    });
};

const showDownloadModal = ref(false);
const passportNumber = ref('');
const selectedDownloadRow = ref<any>(null);
const downloadError = ref('');


const openDownloadModal = (row: any) => {
    selectedDownloadRow.value = row;
    passportNumber.value = '';
    downloadError.value = '';
    showDownloadModal.value = true;
};

import axios from 'axios';

const verifyAndDownload = async () => {
    if (!passportNumber.value) {
        downloadError.value = 'Passport number is required';
        return;
    }

    try {
        const response = await axios.post('/verify-download-token', {
            token: tokenInput.value,
            passport_number: passportNumber.value,
        });

        if (response.data.success) {
            window.open(response.data.download_url);
            showDownloadModal.value = false;
        } else {
            downloadError.value = response.data.message || 'Invalid token';
        }

    } catch (error: any) {
        downloadError.value = error.response?.data?.message || 'Invalid token';
    }
};

</script>
