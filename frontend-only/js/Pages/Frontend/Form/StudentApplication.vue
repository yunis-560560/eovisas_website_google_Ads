<script setup lang="ts">
import { Head, usePage } from '@inertiajs/vue3';
import FrontLayout from '../../../Layouts/FrontLayout.vue';
import StudentApplicationForm from './Parts/Form.vue';
import StudentApplicationDocuments from './Parts/Documents.vue';
import StudentApplicationThanks from './Parts/Thanks.vue';

defineOptions({
    layout: FrontLayout,
});

import { computed, ref, watch } from 'vue';

const formBuilder = computed(() => usePage().props.formBuilder);
const application = computed(() => usePage().props.application as any);
const course = computed(() => usePage().props.course as any);
const documents = usePage().props.documents as any;

const currentStep = () => {
    if (usePage().props.thankYou) {
        return 3;
    }
    if (application.value.form_data.length > 0) {
        return course.value.two_step_form ? 2 : 2;
    }
    return 1;
};

const activeStep = ref(currentStep());

watch(() => usePage().props.thankYou, (newValue) => {
    if (newValue) {
        activeStep.value = 3;
    }
}, { immediate: true });

watch(() => application.value.form_data, (newVal) => {
    if (newVal.length > 0 && activeStep.value === 1) {
        activeStep.value = course.value.two_step_form ? 2 : 3;
    }
});
</script>

<template>
    <Head>
        <title>Student Application Form</title>
        <meta name="description" content="Student Application Form for Course Enrollment" />
        <meta name="keywords" content="student, application, form, course, enrollment" />
    </Head>

    <div class="flex flex-col pt-10 min-h-screen">
        <Stepper v-model:value="activeStep" class="h-full grow-1 flex flex-col items-stretch w-full">
            <StepList class="justify-center items-center w-full max-w-4xl mx-auto mb-10 hidden lg:flex" :unstyled="true">
                <!-- Step 1: Form Fill Up -->
                <Step v-slot="{ a11yAttrs }" asChild :value="1" disabled>
                    <div class="flex flex-col items-center flex-1" v-bind="a11yAttrs.root">
                        <button v-bind="a11yAttrs.header" class="focus:outline-none">
                            <div class="flex items-center justify-center w-8 h-8 rounded-full border-2 transition-all duration-200"
                                :class="activeStep > 1 ? 'bg-black border-black' : activeStep === 1 ? 'bg-white border-gray-400' : 'bg-white border-gray-300'">
                                <span v-if="activeStep > 1" class="text-white text-base">&#10003;</span>
                                <span v-else class="text-gray-500 text-xs font-semibold">01</span>
                            </div>
                        </button>
                        <span class="mt-2 font-bold text-sm"
                            :class="activeStep >= 1 ? 'text-black' : 'text-gray-500'">
                            Form Fill Up
                        </span>
                    </div>
                </Step>

                <!-- Connector 1 -->
                <div
                    class="h-1 flex-1 mx-1 transition-all duration-200"
                    v-if="course.two_step_form"
                    :class="activeStep > 1 ? 'bg-black opacity-100' : 'bg-gray-300 opacity-40'"
                ></div>

                <!-- Step 2: Document Upload (conditionally rendered) -->
                <Step
                    v-if="course.two_step_form"
                    v-slot="{ a11yAttrs }"
                    asChild
                    :value="2"
                    disabled
                >
                    <div class="flex flex-col items-center flex-1" v-bind="a11yAttrs.root">
                        <button v-bind="a11yAttrs.header" class="focus:outline-none">
                            <div
                                class="flex items-center justify-center w-8 h-8 rounded-full border-2 transition-all duration-200"
                                :class="activeStep > 2 ? 'bg-black border-black' : activeStep === 2 ? 'bg-white border-gray-400' : 'bg-white border-gray-300'"
                            >
                                <span v-if="activeStep > 2" class="text-white text-base">&#10003;</span>
                                <span v-else class="text-gray-500 text-xs font-semibold">02</span>
                            </div>
                        </button>
                        <span
                            class="mt-2 font-bold text-sm"
                            :class="activeStep >= 2 ? 'text-black' : 'text-gray-500'"
                        >
                            Document Upload
                        </span>
                    </div>
                </Step>

                <!-- Connector 2 (only if Step 2 exists) -->
                <div
                    class="h-1 flex-1 mx-1 transition-all duration-200"
                    :class="activeStep > (course.two_step_form ? 2 : 1) ? 'bg-black opacity-100' : 'bg-gray-300 opacity-40'"
                ></div>

                <!-- Step 3: Confirmation -->
                <Step
                    v-slot="{ a11yAttrs }"
                    asChild
                    :value="course.two_step_form ? 3 : 2"
                    disabled
                >
                    <div class="flex flex-col items-center flex-1" v-bind="a11yAttrs.root">
                        <button v-bind="a11yAttrs.header" class="focus:outline-none">
                            <div
                                class="flex items-center justify-center w-8 h-8 rounded-full border-2 transition-all duration-200"
                                :class="activeStep > (course.two_step_form ? 3 : 2) ? 'bg-black border-black' : activeStep === (course.two_step_form ? 3 : 2) ? 'bg-white border-gray-400' : 'bg-white border-gray-300'"
                            >
                                <span v-if="activeStep > (course.two_step_form ? 3 : 2)" class="text-white text-base">&#10003;</span>
                                <span v-else class="text-gray-500 text-xs font-semibold">
                                    {{ course.two_step_form ? '03' : '02' }}
                                </span>
                            </div>
                        </button>
                        <span
                            class="mt-2 font-bold text-sm"
                            :class="activeStep >= (course.two_step_form ? 3 : 2) ? 'text-black' : 'text-gray-500'"
                        >
                            Confirmation
                        </span>
                    </div>
                </Step>
            </StepList>

            <!-- Step Panels -->
            <StepPanels class="flex-1 w-full max-w-4xl mx-auto">
                <!-- Panel 1 -->
                <StepPanel :value="1">
                    <StudentApplicationForm :formBuilder="formBuilder" :application="application" />
                </StepPanel>

                <!-- Panel 2 (conditionally rendered) -->
                <StepPanel v-if="course.two_step_form" :value="2">
                    <StudentApplicationDocuments :application="application" :documents="documents" />
                </StepPanel>

                <!-- Panel 3 or 2 (depending on 2-step form) -->
                <StepPanel :value="course.two_step_form ? 3 : 2">
                    <StudentApplicationThanks />
                </StepPanel>
            </StepPanels>
        </Stepper>
    </div>
</template>
