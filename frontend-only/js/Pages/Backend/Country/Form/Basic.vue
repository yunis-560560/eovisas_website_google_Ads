<template>
    <form @submit.prevent="submit" enctype="multipart/form-data">
        <h5 class="font-semibold mb-4 text-lg">
            Basic Information
        </h5>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div class="flex flex-col">
                <label for="name" class="text-sm font-semibold">Name</label>
                <input type="text" name="name" id="name" class="border border-gray-300 rounded p-2 w-full"
                    v-model="form.name" />
                <span class="text-red-500" v-if="errors.name">{{ errors.name }}</span>
            </div>

            <div class="flex flex-col">
                <label for="visa_type" class="text-sm font-semibold">Visa Type</label>
                <select
                    name="visa_type"
                    id="visa_type"
                    class="border border-gray-300 rounded p-2"
                    v-model="form.visa_type"
                >
                    <option value="">Select Visa Type</option>
                    <option value="Visa Free">Visa Free</option>
                    <option value="Visa on Arrival">Visa on Arrival</option>
                    <option value="e-Visas">e-Visas</option>
                    <option value="Sticker Visa">Sticker Visa</option>
                </select>
                <span class="text-red-500" v-if="errors.visa_type">{{ errors.visa_type }}</span>
            </div>

            <div class="flex flex-col">
                <label for="seo_title" class="text-sm font-semibold">SEO Title</label>
                <input type="text" name="seo_title" id="seo_title" class="border border-gray-300 rounded p-2"
                    v-model="form.seo_title" />
                <span class="text-red-500" v-if="errors.seo_title">{{ errors.seo_title }}</span>
            </div>

            <div class="flex flex-col">
                <label for="visa_fee" class="text-sm font-semibold">Visa Fee</label>
                <input type="number" name="visa_fee" id="visa_fee" class="border border-gray-300 rounded p-2"
                    v-model="form.visa_fee" />
                <span class="text-red-500" v-if="errors.visa_fee">{{ errors.visa_fee }}</span>
                <span>Set Value to "0" to apply it for free</span>
                <span>The Visa Fee in Round Figure Like 1299 (No Any Special Character)</span>
            </div>

            <div class="flex flex-col">
                <label for="service_fee" class="text-sm font-semibold">Service Fee</label>
                <input type="number" name="service_fee" id="service_fee" class="border border-gray-300 rounded p-2"
                    v-model="form.service_fee" />
                <span class="text-red-500" v-if="errors.service_fee">{{ errors.service_fee }}</span>
                <span>Set Value to "0" to apply it for free</span>
            </div>

            <div class="flex flex-col">
                <label for="processing_time" class="text-sm font-semibold">Processing Time</label>
                <input type="text" name="processing_time" id="processing_time"
                    class="border border-gray-300 rounded p-2" v-model="form.processing_time" />
                <span class="text-red-500" v-if="errors.processing_time">{{ errors.processing_time }}</span>
            </div>

            <div class="flex flex-col">
                <label for="approval_time" class="text-sm font-semibold">Approval Rating</label>
                <input type="number" name="approval_time" id="approval_time" step="1" min="0" max="100"
                    class="border border-gray-300 rounded p-2" v-model="form.approval_time" />
                <span class="text-red-500" v-if="errors.approval_time">{{ errors.approval_time }}</span>
            </div>

            <div class="flex flex-col">
                <label for="rating" class="text-sm font-semibold">Rating</label>
                <input type="number" name="rating" id="rating" class="border border-gray-300 rounded p-2" step="0.1"
                    min="0" max="5" v-model="form.rating" />
                <span class="text-red-500" v-if="errors.rating">{{ errors.rating }}</span>
            </div>
            <div class="flex flex-col">
                <label for="currency" class="text-sm font-semibold">Currency</label>
                <select name="currency" id="currency" class="border border-gray-300 rounded p-2"
                    v-model="form.currency">
                    <option value="USD">USD</option>
                    <option selected value="INR">INR</option>
                </select>
                <span class="text-red-500" v-if="errors.currency">{{ errors.currency }}</span>
            </div>
            
            <!-- <div class="flex flex-col">
                <label for="visa_types" class="text-sm font-semibold">Visa Types</label>
                <MultiSelect :options="visaTypes" v-model="form.visa_types" optionLabel="name" optionValue="id"
                    placeholder="Select Visa Types" class="w-full" :class="{ 'p-invalid': errors.visa_types }" />
                <span class="text-red-500" v-if="errors.visa_types">{{ errors.visa_types }}</span>
            </div> -->
            <div class="flex flex-col">
                <label for="heading" class="text-sm font-semibold">Heading</label>
                <input type="text" name="heading" id="heading" class="border border-gray-300 rounded p-2 w-full"
                    v-model="form.heading" />
                <span class="text-red-500" v-if="errors.heading">{{ errors.heading }}</span>
            </div>
            <div class="flex flex-row items-center mt-4 gap-5">
                <label for="status" class="text-sm font-semibold">Status</label>
                <ToggleButton v-model="form.status" onLabel="Active" offLabel="Inactive" onIcon="pi pi-check"
                    offIcon="pi pi-times" class="ml-4" />
                <span class="text-red-500" v-if="errors.status">{{ errors.status }}</span>

                <label for="is_featured" class="text-sm font-semibold">Featured</label>
                <ToggleButton v-model="form.is_featured" onLabel="Yes" offLabel="No" onIcon="pi pi-check"
                    offIcon="pi pi-times" class="ml-4" />
                <span class="text-red-500" v-if="errors.is_featured">{{ errors.is_featured }}</span>
            </div>
            <div class="flex flex-col col-span-full">
                <label for="description" class="text-sm font-semibold">Description</label>
                <textarea name="description" id="description" rows="4" class="border border-gray-300 rounded p-2 w-full"
                    v-model="form.description"></textarea>
                <span class="text-red-500" v-if="errors.description">{{ errors.description }}</span>
            </div>
        </div>




        <div class="grid grid-cols-1 sm:grid-cols-2 mt-10 gap-8">
            <!-- Thumbnail Upload -->
            <div class="flex flex-col items-center gap-4">
                <label class="text-sm font-semibold">Thumbnail</label>
                <FileUpload mode="basic" @select="(e) => onFileSelect(e, 'thumbnail')" accept="image/*" customUpload
                    auto severity="secondary" class="p-button-outlined" />
                <span class="text-red-500" v-if="errors.thumbnail_image">{{ errors.thumbnail_image }}</span>
                <img v-if="thumbnailSrc" :src="thumbnailSrc" alt="Thumbnail"
                    class="shadow-md rounded-xl w-full sm:w-64" />
            </div>

            <!-- Image Upload -->
            <div class="flex flex-col items-center gap-4">
                <label class="text-sm font-semibold">Image</label>
                <FileUpload mode="basic" @select="(e) => onFileSelect(e, 'image')" accept="image/*" customUpload auto
                    severity="secondary" class="p-button-outlined" />
                <span class="text-red-500" v-if="errors.image_image">{{ errors.image_image }}</span>
                <img v-if="imageSrc" :src="imageSrc" alt="Image" class="shadow-md rounded-xl w-full sm:w-64" />
            </div>
        </div>

        <div class="mt-6 text-end">
            <Button type="submit" label="Edit Basic Info" class="p-button-primary" icon="pi pi-check"
                :disabled="form.processing" iconPos="right" />
        </div>
    </form>
</template>

<script setup lang="ts">
import { router, useForm } from '@inertiajs/vue3';
import countryStore from '../../../../routes/admin/country-edit-basic'
import { ref } from 'vue';
import { computed } from 'vue';
const props = defineProps({
    country: {
        type: Object,
        required: true,
    },
    appName: {
        type: String,
        required: true,
    },
});
const editData = props.country;
const form = useForm({
    name: editData.name,
    visa_type: editData.visa_type,
    seo_title: editData.seo_title,
    visa_fee: editData.visa_fee,
    service_fee: editData.service_fee,
    processing_time: editData.processing_time,
    rating: editData.rating,
    currency: editData.currency,
    thumbnail_image: null as File | null,
    image_image: null as File | null,
    visa_types: editData?.visa_types || [],
    heading: editData?.heading || '',
    description: editData?.description || '',
    approval_time: editData?.approval_time || '',
    status: editData?.status ? true : false,
    is_featured: editData?.is_featured ? true : false,
});
const visaTypes = [
    { id: 'tourist', name: 'Tourist Visa' },
    { id: 'business', name: 'Business Visa' },
    { id: 'student', name: 'Student Visa' },
]
const submit = () => {
    const result = form.post(
        countryStore.url(props.country.id), {
        onSuccess: () => {
            router.reload({ only: ['countries'] });
        },
    }
    );
};
function onFileSelect(event: { files: File[] }, type: 'thumbnail' | 'image') {
    const file = event.files[0];
    const reader = new FileReader();
    reader.onload = (e: ProgressEvent<FileReader>) => {
        if (e.target?.result) {
            if (type === 'thumbnail') {
                thumbnailSrc.value = e.target.result as string;
                form.thumbnail_image = file;
            } else if (type === 'image') {
                imageSrc.value = e.target.result as string;
                form.image_image = file;
            }
        }
    };

    if (file) {
        reader.readAsDataURL(file);
    }
}
const thumbnailSrc = ref<string | null>(editData.thumbnail ? editData.thumbnail : null);
const imageSrc = ref<string | null>(editData.image ? editData.image : null);
const errors = computed(() => {
    return form.errors;
});
</script>
