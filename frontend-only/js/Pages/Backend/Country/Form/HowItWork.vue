<template>
    <form enctype="multipart/form-data" @submit.prevent="submit">
        <h5 class="font-semibold mb-4 text-lg">How It Work Section</h5>

        <div class="flex flex-col mb-4">
            <label class="text-sm font-semibold">Heading</label>
            <input type="text" class="border border-gray-300 rounded p-2 w-full" v-model="form.heading" />
            <span class="text-red-500" v-if="errors.heading">{{ errors.heading }}</span>
        </div>

        <div class="flex flex-col mb-4">
            <label class="text-sm font-semibold">Subheading</label>
            <textarea class="border border-gray-300 rounded p-2 w-full" v-model="form.subheading"></textarea>
            <span class="text-red-500" v-if="errors.subheading">{{ errors.subheading }}</span>
        </div>

        <div v-for="(step, index) in form.steps" :key="index" class="border rounded p-4 mb-3 relative">
            <div class="mb-2">
                <label class="block text-sm font-semibold">Title</label>
                <input type="text" v-model="step.title" class="border border-gray-300 rounded p-2 w-full" />
                <span class="text-red-500 text-sm" v-if="errors[`steps.${index}.title`]">
                    {{ errors[`steps.${index}.title`] }}
                </span>
            </div>

            <div class="mb-2">
                <label class="block text-sm font-semibold">Description</label>
                <textarea v-model="step.description" class="border border-gray-300 rounded p-2 w-full"></textarea>
                <span class="text-red-500 text-sm" v-if="errors[`steps.${index}.description`]">
                    {{ errors[`steps.${index}.description`] }}
                </span>
            </div>

            <button
                type="button"
                @click="removeStep(index)"
                class="absolute top-2 right-2 text-red-500 text-xs"
                v-if="form.steps.length > 1"
            >
                Remove
            </button>

            <div class="flex items-center mt-2">
                <span class=" font-semibold">Step</span>
                <span class="text-blue-500 ml-2">{{ index + 1 }}</span>
                <span class="text-gray-500 text-xs ml-2">of 3</span>
            </div>
        </div>
        <div class="flex items-center mt-4">
            <button
                type="button"
                @click="addStep"
                class="bg-blue-500 text-white rounded px-4 py-2"
                v-if="form.steps.length < 3"
            >
                Add Step
            </button>
            <span class="text-gray-500 text-xs ml-2">You can add up to 3 steps.</span>
        </div>


        <div class="mt-6 text-end">
            <Button type="submit" label="Save How It Work Section" class="p-button-primary" icon="pi pi-check" iconPos="right" />
        </div>
    </form>
</template>
<script setup lang="ts">
import { computed, reactive } from 'vue';
import { router, useForm } from '@inertiajs/vue3';
import { useToast } from 'primevue/usetoast';
import countryEditHowItWork from '../../../../routes/admin/country-edit-how-it-work';
const toast = useToast();
const defineProp = defineProps({
    country: {
        type: Object,
        required: true,
    }
});

const country = defineProp.country as any;
const howItWork = country.how_it_work as any;

const form = useForm({
    country_id: country.id,
    heading: howItWork?.heading || '',
    subheading: howItWork?.subheading || '',
    steps: howItWork?.steps?.length
        ? howItWork.steps
        : [{ title: '', description: '' }],
});

function addStep() {
    // add step  only if there last step is not empty
    const lastStep = form.steps[form.steps.length - 1];
    if (lastStep.title === '' || lastStep.description === '') {
        toast.add({
            severity: 'warn',
            summary: 'Warning',
            detail: 'Please fill the last step before adding a new one.',
            group: "br",
            life: 3000,
        });
        return;
    }
    if (form.steps.length < 3) {
        form.steps.push({ title: '', description: '' });
    }
    else {
        toast.add({
            severity: 'warn',
            summary: 'Warning',
            detail: 'You can only add up to 3 steps.',
            group:"br",
            life: 3000,
        });
    }
}

function removeStep(index: number) {
    form.steps.splice(index, 1);
}

function submit() {
    form.post(countryEditHowItWork.url(country.id));
}

const errors = computed(() => form.errors as Partial<Record<string, string>>);
</script>
