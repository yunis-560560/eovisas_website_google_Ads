<template>
    <form enctype="multipart/form-data" @submit.prevent="submit">
        <h5 class="font-semibold mb-4 text-lg">
            Why Choose Us Section
        </h5>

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

        <div class="flex flex-col mb-4">
            <label class="text-sm font-semibold">Button Text</label>
            <input type="text" class="border border-gray-300 rounded p-2 w-full" v-model="form.btn_text" />
            <span class="text-red-500" v-if="errors.btn_text">{{ errors.btn_text }}</span>
        </div>
        <div class="flex flex-col mb-4">
            <label class="text-sm font-semibold">Button Link</label>
            <input type="text" class="border border-gray-300 rounded p-2 w-full" v-model="form.btn_link" />
            <span class="text-red-500" v-if="errors.btn_link">{{ errors.btn_link }}</span>
        </div>

        <div class="flex flex-col mb-4">
            <label class="text-sm font-semibold">Year of Experience</label>
            <input type="number" class="border border-gray-300 rounded p-2 w-full" v-model="form.year_of_experience" />
            <span class="text-red-500" v-if="errors.year_of_experience">{{ errors.year_of_experience }}</span>
        </div>

        <div class="flex flex-col mb-4">
            <label class="text-sm font-semibold">Phone Number</label>
            <input type="text" class="border border-gray-300 rounded p-2 w-full" v-model="form.phone_number" />
            <span class="text-red-500" v-if="errors.phone_number">{{ errors.phone_number }}</span>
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

            <button type="button" @click="removeStep(index)" class="absolute top-2 right-2 text-red-500 text-xs"
                v-if="form.steps.length > 1">
                Remove
            </button>

            <div class="flex items-center mt-2">
                <span class=" font-semibold">Step</span>
                <span class="text-blue-500 ml-2">{{ index + 1 }}</span>
                <span class="text-gray-500 text-xs ml-2">of 3</span>
            </div>
        </div>
        <div class="flex items-center mt-4">
            <button type="button" @click="addStep" class="bg-blue-500 text-white rounded px-4 py-2"
                v-if="form.steps.length < 3">
                Add Step
            </button>
            <span class="text-gray-500 text-xs ml-2">You can add up to 3 steps.</span>
        </div>

        <div class="flex flex-col mt-5 items-start">
            <label for="image" class="text-sm font-semibold mb-1">Image</label>
            <FileUpload mode="basic" @select="(e) => onFileSelect(e, 'image')" accept="image/*" customUpload auto
                severity="secondary" class="p-button-outlined" />
            <span class="text-red-500" v-if="errors.image_image">{{ errors.image_image }}</span>
            <img v-if="imageSrc" :src="imageSrc" alt="Image" class="shadow-md rounded-xl w-full sm:w-64" />
        </div>


        <div class="mt-6 text-end">
            <Button type="submit" label="Save Why Choose Us Section" class="p-button-primary" icon="pi pi-check"
                iconPos="right" />
        </div>
    </form>
</template>
<script setup lang="ts">
import { computed, reactive } from 'vue';
import { router, useForm } from '@inertiajs/vue3';
import { useToast } from 'primevue/usetoast';
import countryEditWhyChooseUs from '../../../../routes/admin/country-edit-why-choose-us';
import { ref } from 'vue';
const toast = useToast();
const defineProp = defineProps({
    country: {
        type: Object,
        required: true,
    }
});

const country = defineProp.country as any;
const whyChooseUs = country.why_choose_us;

const form = useForm({
    country_id: country.id,
    heading: whyChooseUs?.heading || '',
    subheading: whyChooseUs?.subheading || '',
    steps: whyChooseUs?.steps || [{ title: '', description: '' }],
    image_image: null as File | null,
    btn_text: whyChooseUs?.btn_text || '',
    btn_link: whyChooseUs?.btn_link || '',
    year_of_experience: whyChooseUs?.year_of_experience || null,
    phone_number: whyChooseUs?.phone_number || '',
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
            group: "br",
            life: 3000,
        });
    }
}

function removeStep(index: number) {
    form.steps.splice(index, 1);
}

function submit() {
    form.post(countryEditWhyChooseUs.url(country.id));
}

const errors = computed(() => form.errors as Partial<Record<string, string>>);
const imageSrc = ref<string | null>(whyChooseUs?.image || null);
function onFileSelect(event: { files: File[] }, type: 'thumbnail' | 'image') {
    const file = event.files[0];
    const reader = new FileReader();

    reader.onload = (e: ProgressEvent<FileReader>) => {
        if (e.target?.result) {
            if (type === 'image') {
                imageSrc.value = e.target.result as string;
                form.image_image = file;
            }
        }
    };

    if (file) {
        reader.readAsDataURL(file);
    }
}
</script>
