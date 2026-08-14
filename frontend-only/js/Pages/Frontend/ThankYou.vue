<template>
    <div class="flex flex-col items-center justify-center min-h-[60vh] py-10 px-4">
        <h2 class="text-3xl md:text-5xl font-bold text-gray-900 mb-6 text-center">
            We are professionals who<br>
            make it happen: <span class="text-blue-600">Stay tuned.</span>
        </h2>
        <div class="flex flex-col md:flex-row items-center gap-10 bg-white p-8 w-full max-w-4xl">
            <!-- Profile Image -->
            <div class="flex-shrink-0 flex flex-col items-center w-full md:w-auto">
                <img :src="application?.profileImage || 'https://placehold.co/220x220?text=' + application?.applicant_name || 'Profile Image'"
                    alt="Profile"
                    class="object-cover mb-4 rounded-2xl border-4 border-blue-100 shadow w-32 h-32 md:w-40 md:h-40 lg:w-48 lg:h-48 xl:w-56 xl:h-56 2xl:w-64 2xl:h-64" />
            </div>
            <!-- Info Section -->
            <div class="flex-1 flex flex-col justify-center w-full md:w-auto">
                <div class="mb-4 text-center md:text-left">
                    <h3 class="text-xl md:text-2xl font-semibold text-gray-800 mb-1">
                        {{ application?.applicant_name || 'Applicant Name' }}
                    </h3>
                    <div class="text-blue-600 text-base mb-2 font-medium">
                        {{ application?.visa_type?.charAt(0).toUpperCase() + application?.visa_type?.slice(1) ||
                        'Business' }}
                    </div>
                    <p class="text-gray-500 text-base mb-4 max-w-lg mx-auto md:mx-0">
                        Thank you for submitting your visa application. Your application is currently under review.
                    </p>
                    <div class="text-gray-700 text-base space-y-1">
                        <div>
                            <span class="font-semibold">Visa applied: </span>
                            <span>{{ application?.country?.name || 'Visa Special' }}</span>
                        </div>
                        <div>
                            <span class="font-semibold">Visa type: </span>
                            <span>{{ application?.visa_type?.charAt(0).toUpperCase() + application?.visa_type?.slice(1)
                                || 'Business' }}</span>
                        </div>
                        <div>
                            <span class="font-semibold">Approval status: </span>
                            <span :class="{
                                ' text-gray-600': application?.status === 'pending',
                                ' text-gray-800': application?.status === 'approved' || application?.status === 'completed',
                                ' text-gray-900': application?.status === 'rejected'
                            }">
                                {{ (application?.status || 'Pending').charAt(0).toUpperCase() + (application?.status ||
                                'Pending').slice(1) }}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div class="flex items-center justify-center md:justify-start gap-4 mt-6">
            <Link :href="trackApplicationurl.url({ token: application?.token })">
            <Button label="Track Application" severity="contrast"
                icon="pi pi-search" iconPos="right" class="w-full md:w-auto"
                @click="() => toast.add({ severity: 'info', summary: 'Tracking Application', detail: 'Redirecting to track application page...' })"
            />
            </Link>
            <Link
                :href="generateApplicationTokenUrl.url({ countryuuId: application.country?.uuid, visaType: application.visa_type }) + '?referralCode=' + (application.referral_code ? application.referral_code : application.token)">
            <Button icon="pi pi-plus" iconPos="right"
                :label="`Apply For Another ${(application.visa_type || '').charAt(0).toUpperCase() + (application.visa_type || '').slice(1)} Visa`"
                severity="contrast" />
            </Link>
        </div>
    </div>
    <Head>
        <title>Thank You - Visa Application</title>
        <meta name="description" content="Thank you for submitting your visa application. Your application is currently under review." />
    </Head>
</template>
<script lang="ts" setup>
import trackApplicationurl from '../../routes/trackApplication';
import generateApplicationTokenUrl from '../../routes/generate-application-token';
import { computed, type ComputedRef } from 'vue';
import { useToast } from 'primevue';
import FrontLayout from '../../Layouts/FrontLayout.vue';
import { Link, usePage } from '@inertiajs/vue3';
const application: ComputedRef<any> = computed(() => usePage().props.application);
const toast = useToast();

defineOptions({
    layout: FrontLayout
});
</script>
