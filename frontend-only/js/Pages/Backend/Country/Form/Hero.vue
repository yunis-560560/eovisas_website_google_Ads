<template>
    <form enctype="multipart/form-data" @submit.prevent="submit" >
        <h5 class="font-semibold mb-4 text-lg">
            Hero Section
        </h5>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div class="flex flex-col col-span-full">
                <label for="Heading" class="text-sm font-semibold">Heading</label>
                <input type="text" id="Heading" class="border border-gray-300 rounded p-2 w-full" v-model="form.heading" />
                <span class="text-red-500" v-if="errors.heading">{{ errors.heading }}</span>
            </div>
            <div class="flex flex-col">
                <label for="btn_text" class="text-sm font-semibold">Button Text</label>
                <input type="text" id="btn_text" class="border border-gray-300 rounded p-2" v-model="form.btn_text" />
                <span class="text-red-500" v-if="errors.btn_text">{{ errors.btn_text }}</span>
            </div>
            <div class="flex flex-col">
                <label for="btn_link" class="text-sm font-semibold">Button Link</label>
                <input type="text" id="btn_link" class="border border-gray-300 rounded p-2" v-model="form.btn_link" />
                <span class="text-red-500" v-if="errors.btn_link">{{ errors.btn_link }}</span>
            </div>
            <div class="flex flex-col">
                <label for="Subheading" class="text-sm font-semibold">Subheading</label>
                <Textarea v-model="form.subheading" rows="5" cols="30" />
                <span class="text-red-500" v-if="errors.subheading">{{ errors.subheading }}</span>
            </div>
            <div class="flex flex-col">
                <label for="paragraph" class="text-sm font-semibold">Paragraph</label>
                <Textarea v-model="form.paragraph" rows="5" cols="30" />
                <span class="text-red-500" v-if="errors.paragraph">{{ errors.paragraph }}</span>
            </div>

            <div class="flex flex-col items-start">
                <label class="text-sm font-semibold mb-1">Images</label>

                <FileUpload
                    mode="basic"
                    multiple
                    @select="onMultiFileSelect"
                    accept="image/*"
                    customUpload
                    auto
                    chooseLabel="Select Images"
                    class="p-button-outlined"
                />

                <!-- Error -->
                <span class="text-red-500" v-if="errors.images">{{ errors.images }}</span>

                <!-- Preview Multiple Images -->
                <div class="flex gap-3 flex-wrap mt-3">
                    <div
                        v-for="(img, index) in imageList"
                        :key="index"
                        class="relative"
                    >
                        <img
                            :src="img"
                            class="w-24 h-24 object-cover rounded shadow"
                        />

                        <!-- Delete Button -->
                        <button
                            type="button"
                            @click="removeImage(index)"
                            class="absolute top-0 right-0 bg-red-500 text-white text-xs px-2 py-1 rounded-full"
                        >
                            ✕
                        </button>
                    </div>
                </div>
            </div>

        </div>

        <div class="mt-6 text-end">
            <Button type="submit" label="Save Hero Section" class="p-button-primary" icon="pi pi-check"
                iconPos="right" />
        </div>
    </form>
</template>

<script setup lang="ts">
import { router, useForm } from '@inertiajs/vue3';
import countryEditHero from '../../../../routes/admin/country-edit-hero';
import { ref } from 'vue';
import { computed } from 'vue';
import { usePage } from '@inertiajs/vue3';
const { props } = usePage();
const defineProp = defineProps({
    country: {
        type: Object,
        required: true,
    },
    appName: {
        type: String,
        required: true,
    },
});

const country = computed(() => defineProp.country as any);
const hero = country.value.hero as any;
// console.log('hero', hero);

type HeroForm = {
    country_id: number;
    heading: string;
    subheading: string;
    btn_text: string;
    btn_link: string;
    paragraph: string;
    images: File[];
    removed_images: string[];
};

const form = useForm<HeroForm>({
    country_id: country.value.id,
    heading: hero?.heading || '',
    subheading: hero?.subheading || '',
    btn_text: hero?.btn_text || '',
    btn_link: hero?.btn_link || '',
    paragraph: hero?.paragraph || '',
    images: [],
    removed_images: [],
});

const errors = computed(() => form.errors);

function submit() {
    form.post(countryEditHero.url(country.value.id), {
        forceFormData: true,

        onSuccess: () => {
            files.value = [];
            form.images = [];
            removedImages.value = [];
        }
    });
}

const imageList = ref<string[]>(hero?.images || []);

const files = ref<File[]>([]);

function onMultiFileSelect(event: { files: File[] }) {
    event.files.forEach(file => {

        const exists = files.value.some(
            f =>
                f.name === file.name &&
                f.size === file.size &&
                f.lastModified === file.lastModified
        );

        if (exists) {
            return;
        }

        files.value.push(file);

        const reader = new FileReader();

        reader.onload = (e) => {
            if (e.target?.result) {
                imageList.value.push(e.target.result as string);
            }
        };

        reader.readAsDataURL(file);
    });

    form.images = [...files.value];
}

const removedImages = ref<string[]>([]);

function removeImage(index: number) {
    const removed = imageList.value[index];

    // if old image (URL from DB)
    if (typeof removed === 'string' && removed.includes('http')) {
        removedImages.value.push(removed);
    } else {
        // new file
        files.value.splice(index, 1);
    }

    imageList.value.splice(index, 1);

    form.images = files.value;
    form.removed_images = removedImages.value;
}
</script>
