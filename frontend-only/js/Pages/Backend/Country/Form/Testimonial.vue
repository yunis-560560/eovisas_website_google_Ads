<template>
    <form enctype="multipart/form-data" @submit.prevent="submit">
        <h5 class="font-semibold mb-4 text-lg">Testimonial Section</h5>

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

        <div
            v-for="(testimonial, index) in form.testimonials"
            :key="index"
            class="border rounded p-4 mb-3 relative"
        >
            <div class="mb-2">
                <label class="block text-sm font-semibold">Name</label>
                <input type="text" v-model="testimonial.name" class="border border-gray-300 rounded p-2 w-full" />
                <span class="text-red-500 text-sm" v-if="errors[`testimonials.${index}.name`]">
                    {{ errors[`testimonials.${index}.name`] }}
                </span>
            </div>
            <div class="mb-2">
                <label class="block text-sm font-semibold">Designation</label>
                <input type="text" v-model="testimonial.designation" class="border border-gray-300 rounded p-2 w-full" />
                <span class="text-red-500 text-sm" v-if="errors[`testimonials.${index}.designation`]">
                    {{ errors[`testimonials.${index}.designation`] }}
                </span>
            </div>

            <div class="mb-2">
                <label class="block text-sm font-semibold">Description</label>
                <textarea v-model="testimonial.description" class="border border-gray-300 rounded p-2 w-full"></textarea>
                <span class="text-red-500 text-sm" v-if="errors[`testimonials.${index}.description`]">
                    {{ errors[`testimonials.${index}.description`] }}
                </span>
            </div>


            <label for="image" class="text-sm font-semibold mb-1">Image</label>
            <div class="flex flex-row items-center gap-2 mb-2">
                <img
                    v-if="imagePreviews[index]"
                    :src="imagePreviews[index]"
                    alt="Preview"
                    class="rounded-xl mt-2 w-20"
                />
                <FileUpload
                    mode="basic"
                    accept="image/*"
                    customUpload
                    auto
                    @select="(e) => onFileSelect(e, index)"
                    class="p-button-outlined"
                />
                <span class="text-red-500 text-sm" v-if="errors[`testimonials.${index}.image_image`]">
                    {{ errors[`testimonials.${index}.image_image`] }}
                </span>
            </div>

            <button
                type="button"
                @click="removeTestimonial(index)"
                class="absolute top-2 right-2 text-red-500 text-xs"
                v-if="form.testimonials.length > 1"
            >
                Remove
            </button>
        </div>

        <div class="flex items-center mt-4">
            <Button @click="addTestimonial" label="Add Testimonial" class="p-button-secondary" severity="contrast" />
        </div>

        <div class="mt-6 text-end">
            <Button type="submit" label="Save Testimonial Section" class="p-button-primary" icon="pi pi-check" iconPos="right" />
        </div>
    </form>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useForm, router } from '@inertiajs/vue3';
import { useToast } from 'primevue/usetoast';
import FileUpload from 'primevue/fileupload';
import countryEditTestimonial from '../../../../routes/admin/country-edit-testimonial';

const toast = useToast();

const defineProp = defineProps({
    country: {
        type: Object,
        required: true,
    },
});

const country = defineProp.country as any;
const testimonialData = country.testimonial as any;

const form = useForm({
    country_id: country.id,
    heading: testimonialData?.heading || '',
    subheading: testimonialData?.subheading || '',
    testimonials: testimonialData?.testimonials?.length
        ? testimonialData.testimonials.map((item: any) => ({
            name: item.name || '',
            description: item.description || '',
            designation: item.designation || '',
            image_image: null,
            image_url: item.image || null,
        }))
        : [{ name: '', description: '', designation: '', image_image: null, image_url: null }],
});

const imagePreviews = ref<string[]>([]);

// Initialize previews if existing images are present
form.testimonials.forEach((testimonial: any, index: number) => {
    if (testimonial.image_url) {
        imagePreviews.value[index] = testimonial.image_url;
    }
});

function addTestimonial() {

    const lastTestimonial = form.testimonials[form.testimonials.length - 1];
    if (lastTestimonial.name === '' || lastTestimonial.description === '' || lastTestimonial.designation === '') {
        toast.add({
            severity: 'warn',
            summary: 'Warning',
            detail: 'Please fill the last testimonial before adding a new one.',
            group: "br",
            life: 3000,
        });
        return;
    }
    if (form.testimonials.length < 3) {
        form.testimonials.push({ name: '', description: '', designation: '', image_image: null, image_url: null });
        imagePreviews.value.push('');
    } else {
        toast.add({
            severity: 'warn',
            summary: 'Warning',
            detail: 'You can only add up to 3 testimonials.',
            group: "br",
            life: 3000,
        });
    }
}

function removeTestimonial(index: number) {
    form.testimonials.splice(index, 1);
    imagePreviews.value.splice(index, 1);
}

function onFileSelect(event: { files: File[] }, index: number) {
    const file = event.files[0];
    const reader = new FileReader();

    reader.onload = (e: ProgressEvent<FileReader>) => {
        if (e.target?.result) {
            imagePreviews.value[index] = e.target.result as string;
            form.testimonials[index].image_image = file;
        }
    };

    if (file) {
        reader.readAsDataURL(file);
    }
}

function submit() {
    form.post(countryEditTestimonial.url(country.id), {
        forceFormData: true,
    });
}

const errors = computed(() => form.errors as Partial<Record<string, string>>);
</script>
