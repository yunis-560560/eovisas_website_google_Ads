<template>

    <Head>
        <title>
            {{ post?.uuid ? 'Edit' : 'Create' }} Post - {{ AppName }}
        </title>
    </Head>

    <div class="p-6 mx-auto">
        <div class="bg-white rounded-2xl shadow p-6 space-y-6">
            <h2 class="text-2xl font-bold mb-4">            
                {{ post?.uuid ? 'Edit' : 'Create' }} Post 
            </h2>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label for="title" class="block text-sm font-medium text-gray-700">Title</label>
                    <InputText id="title" v-model="form.title" class="mt-1 w-full" />
                    <span v-if="errors.title" class="text-red-500 text-sm">{{ errors.title }}</span>
                </div>
                <div>
                    <label for="slug" class="block text-sm font-medium text-gray-700">Slug</label>
                    <InputText id="slug" v-model="form.slug" class="mt-1 w-full" />
                    <span v-if="errors.slug" class="text-red-500 text-sm">{{ errors.slug }}</span>
                </div>
                <div>
                    <label for="status" class="block text-sm font-medium text-gray-700">Status</label>
                    <Dropdown id="status" v-model="form.status" :options="statuses" class="mt-1 w-full"
                        option-label="label" option-value="value" />
                    <span v-if="errors.status" class="text-red-500 text-sm">{{ errors.status }}</span>
                </div>
                <div>
                    <label for="category_id" class="block text-sm font-medium text-gray-700">Category</label>
                    <Select id="category_id" v-model="form.category_id" :options="categories" optionLabel="label"
                        optionValue="value" class="mt-1 w-full" />


                    <span v-if="errors.category_id" class="text-red-500 text-sm">{{ errors.category_id }}</span>
                    <Button label="Add Category" icon="pi pi-plus" class="mt-2 p-button-sm p-button-secondary"
                        @click="addCategory" />
                </div>
            </div>

            <div>
                <label for="content" class="block text-sm font-medium text-gray-700">Content</label>
                <Editor id="content" v-model="form.content" editorStyle="height: 320px" class="mt-1" />
            </div>
        </div>

        <div class="bg-white rounded-2xl shadow p-6 mt-3 space-y-6">
            <h2 class="text-xl font-semibold text-gray-800 mb-4">Slider Details</h2>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                    <label for="slider_heading" class="block text-sm font-medium text-gray-700">Slider Heading</label>
                    <InputText id="slider_heading" v-model="form.slider_heading" class="mt-1 w-full" />
                </div>
                <div>
                    <label for="slider_subheading" class="block text-sm font-medium text-gray-700">Slider Subheading</label>
                    <InputText id="slider_subheading" v-model="form.slider_subheading" class="mt-1 w-full" />
                </div>
                <div class="flex flex-col justify-start items-start gap-3">
                    <label for="slider_image" class="block text-sm font-medium text-gray-700">Slider Image</label>
                    <FileUpload mode="basic" severity="secondary" @select="(e) => onFileSelect(e, 'slider_image')" accept="image/*" customUpload auto  class="p-button-outlined" />
                    <span class="text-red-500" v-if="errors.slider_image">{{ errors.slider_image }}</span>
                    <img v-if="sliderImagePreview" :src="sliderImagePreview" alt="Slider Image" class="shadow-md rounded-xl w-full sm:w-64" />
                </div>
            </div>
        </div>

        <div class="bg-white rounded-2xl shadow p-6 mt-3 space-y-6">
            <h2 class="text-xl font-semibold text-gray-800">Media & SEO</h2>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label for="meta_title" class="block text-sm font-medium text-gray-700">Meta Title</label>
                    <InputText id="meta_title" v-model="form.meta_title" class="mt-1 w-full" />
                </div>
                <div>
                    <label for="tags" class="block text-sm font-medium text-gray-700">Tags</label>
                    <Chips id="tags" v-model="form.tags" class="mt-1 w-full" />
                </div>
                <div>
                    <label for="meta_description" class="block text-sm font-medium text-gray-700">Meta
                        Description</label>
                    <Textarea id="meta_description" v-model="form.meta_description" rows="3" class="mt-1 w-full" />
                </div>
                <div class="flex flex-col justify-start items-start gap-3">
                    <label for="image" class="block text-sm font-medium text-gray-700">Image</label>
                    <FileUpload mode="basic" @select="(e) => onFileSelect(e, 'image')" accept="image/*" customUpload
                        auto severity="secondary" class="p-button-outlined" />
                    <span class="text-red-500" v-if="errors.image">{{ errors.image }}</span>
                    <img v-if="image" :src="image" alt="Image" class="shadow-md rounded-xl w-full sm:w-64" />
                </div>
            </div>
        </div>

        <div class="flex justify-end mt-8">
            <Button
                icon="pi pi-check"
                :label="post?.uuid ? 'Update Post' : 'Create Post'"
                class="p-button-success px-6 py-2 rounded-lg"
                @click="submitForm"
                :disabled="form.processing"/>
        </div>
    </div>


    <Dialog v-model:visible="visible" header="Add Category" :modal="true" class="w-1/2" :closable="false">
        <div class="flex flex-col gap-4">
            <div>
                <label for="category_name" class="block text-sm font-medium text-gray-700">Name (Required)</label>
                <InputText id="category_name" v-model="categoryForm.name" class="mt-1 w-full"
                    :invalid="!categoryErrors.name" />
                <span v-if="categoryErrors.name" class="text-red-500 text-sm">{{ categoryErrors.name }}</span>
            </div>
            <div>
                <label for="category_status" class="block text-sm font-medium text-gray-700">Status</label>
                <Dropdown id="category_status" v-model="categoryForm.status" :options="catStatus" class="mt-1 w-full"
                    option-label="label" option-value="value" />
                <span v-if="categoryErrors.status" class="text-red-500 text-sm">{{ categoryErrors.status }}</span>
            </div>
            <div>
                <label for="category_slug" class="block text-sm font-medium text-gray-700">Slug (Optional)</label>
                <InputText id="category_slug" v-model="categoryForm.slug" class="mt-1 w-full"
                    :placeholder="categoryForm.name ? categoryForm.name.replace(/\s+/g, '-').toLowerCase() : ''" />
                <span v-if="categoryErrors.slug" class="text-red-500 text-sm">{{ categoryErrors.slug }}</span>
            </div>
            <div>
                <label for="category_description" class="block text-sm font-medium text-gray-700">Description
                    (Optional)</label>
                <Textarea id="category_description" v-model="categoryForm.description" rows="3" class="mt-1 w-full" />
                <span v-if="categoryErrors.description" class="text-red-500 text-sm">{{ categoryErrors.description
                    }}</span>
            </div>
            <div>
                <label for="category_meta_title" class="block text-sm font-medium text-gray-700">Meta Title
                    (Optional)</label>
                <InputText id="category_meta_title" v-model="categoryForm.meta_title" class="mt-1 w-full" />
                <span v-if="categoryErrors.meta_title" class="text-red-500 text-sm">{{ categoryErrors.meta_title
                    }}</span>
            </div>
            <div>
                <label for="category_meta_description" class="block text-sm font-medium text-gray-700">Meta
                    Description (Optional)</label>
                <Textarea id="category_meta_description" v-model="categoryForm.meta_description" rows="3"
                    class="mt-1 w-full" />
                <span v-if="categoryErrors.meta_description" class="text-red-500 text-sm">{{
                    categoryErrors.meta_description }}</span>
            </div>
            <div class="flex justify-end gap-2 mt-5">
                <Button label="Cancel" class="p-button-secondary" @click="visible = false" />
                <Button label="Create Category"  @click="saveCategory"
                        :disabled="categoryForm.processing" icon="pi pi-check"/>
            </div>
        </div>
    </Dialog>
</template>
<script setup lang="ts">
import { usePage, Head, useForm,router } from '@inertiajs/vue3';
import AppLayout from '../../../Layouts/AppLayout.vue';
import { computed } from 'vue';
import { ref } from 'vue';
import storeorupdate from '../../../routes/admin/category/createoredit';
import poststoreorupdate from '../../../routes/admin/posts/poststoreorupdate'



interface Post {
    title?: string;
    slug?: string;
    status?: string;
    category_id?: number | string;
    content?: string;
    image?: string;
    tags?: string[];
    meta_title?: string;
    meta_description?: string;
    slider_heading?: string;
    slider_subheading?: string;
    slider_image?: string;
    uuid?: string;
}

const { props } = usePage<{ categories: { id: number; name: string }[]; post?: Post; appName: string }>();
const AppName = computed(() => props.appName);

defineOptions({
    layout: AppLayout,
});

function onFileSelect(event: { files: File[] }, type: 'slider_image' | 'image') {
    const file = event.files[0];
    const reader = new FileReader();
    reader.onload = (e: ProgressEvent<FileReader>) => {
        if (e.target?.result) {
            if (type === 'image') {
                image.value = e.target.result as string;
                form.image = file;
            }
            
            if (type === 'slider_image') {
                sliderImagePreview.value = e.target.result as string;
                form.slider_image = file;
            }
        }
    };
    if (file) {
        reader.readAsDataURL(file);
    }
}

const statuses = [
    { label: 'Draft', value: 'draft' },
    { label: 'Published', value: 'published' },
    { label: 'Archived', value: 'archived' },
];

const catStatus = [
    { label: 'Active', value: 'active' },
    { label: 'Inactive', value: 'inactive' },
];

const image = ref<string | null>(null);
const sliderImagePreview = ref<string | null>(null);

const post = computed(() => props.post || null);
const form = useForm({
    title: post.value?.title || '',
    slug: post.value?.slug || '',
    status: post.value?.status || 'draft',
    category_id: post.value?.category_id || '',
    content: post.value?.content || '',
    image : null as File | null,
    tags: post.value?.tags || [] ,
    meta_title: post.value?.meta_title || '',
    meta_description: post.value?.meta_description || '',
    slider_heading: post.value?.slider_heading || '',
    slider_subheading: post.value?.slider_subheading || '',
    slider_image: null as File | null,
});


// If editing, set image preview
if (post.value && post.value.image) {
    image.value = post.value.image;
}
if (post.value && post.value.slider_image) {
    sliderImagePreview.value = post.value.slider_image;
}
const submitForm = () => {
    const url = props.post && props.post.uuid
        ? poststoreorupdate.url(props.post.uuid)
        : poststoreorupdate.url();

    form.post(url, {
        forceFormData: true,
        onSuccess: () => {
            // handle success (e.g., show notification, redirect, etc.)
        },
    });
};

const addCategory = () => {
    visible.value = true;
    categoryForm.reset();
    categoryForm.clearErrors();
}

const errors = computed(() => {
    return form.errors;
});


const categories = computed(() => (usePage().props?.categories as { id: number; name: string }[]).map((category) => ({
    label: category.name,
    value: category.id,
})));
const visible = ref(false);

const categoryForm = useForm({
    name: '',
    slug: '',
    status: 'active',
    description: '',
    meta_title: '',
    meta_description: '',
});

const categoryErrors = computed(() => {
    return categoryForm.errors;
});
const saveCategory = () => {
    categoryForm.post(storeorupdate.url(), {
        onSuccess: () => {
            visible.value = false;
            router.reload({ only: ['categories'] });
            categoryForm.reset();
        },
    })
}
</script>
