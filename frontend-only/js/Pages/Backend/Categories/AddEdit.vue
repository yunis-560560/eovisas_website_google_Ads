<template>

    <Head>
        <title>
            {{ categoryForm.uuid ? 'Edit' : 'Create' }} Category - {{ AppName }}
        </title>
    </Head>

    <div class="p-6 mx-auto">
        <div class="bg-white rounded-2xl shadow p-6 space-y-6">
            <h2 class="text-xl font-semibold text-gray-800">
                {{ categoryForm.uuid ? 'Edit' : 'Create' }} Category
            </h2>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label for="category_name" class="block text-sm font-medium text-gray-700">Name (Required)</label>
                    <InputText id="category_name" v-model="categoryForm.name" class="mt-1 w-full"
                        :invalid="!!categoryErrors.name" required />
                    <span v-if="categoryErrors.name" class="text-red-500 text-sm">{{ categoryErrors.name }}</span>
                </div>
                <div>
                    <label for="category_status" class="block text-sm font-medium text-gray-700">Status</label>
                    <Dropdown id="category_status" v-model="categoryForm.status" :options="catStatus"
                        class="mt-1 w-full" option-label="label" option-value="value" />
                    <span v-if="categoryErrors.status" class="text-red-500 text-sm">{{ categoryErrors.status }}</span>
                </div>
                <div>
                    <label for="category_slug" class="block text-sm font-medium text-gray-700">Slug (Optional)</label>
                    <InputText id="category_slug" v-model="categoryForm.slug" class="mt-1 w-full"
                        :placeholder="categoryForm.name ? categoryForm.name.replace(/\s+/g, '-').toLowerCase() : ''" />
                    <span v-if="categoryErrors.slug" class="text-red-500 text-sm">{{ categoryErrors.slug }}</span>
                </div>
                <div>
                    <label for="category_meta_title" class="block text-sm font-medium text-gray-700">Meta Title
                        (Optional)</label>
                    <InputText id="category_meta_title" v-model="categoryForm.meta_title" class="mt-1 w-full" />
                    <span v-if="categoryErrors.meta_title" class="text-red-500 text-sm">{{ categoryErrors.meta_title
                    }}</span>
                </div>
                <div>
                    <label for="category_description" class="block text-sm font-medium text-gray-700">Description
                        (Optional)</label>
                    <Textarea id="category_description" v-model="categoryForm.description" rows="3"
                        class="mt-1 w-full" />
                    <span v-if="categoryErrors.description" class="text-red-500 text-sm">{{ categoryErrors.description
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

                <div>
                    <label for="category_featured_image" class="block text-sm font-medium text-gray-700">Featured Image
                        (Optional)</label>
                    <Button label="Choose Image" class="mt-1" @click="fileuploadRef?.choose()" severity="secondary" />
                    <FileUpload mode="basic" @select="onFileSelect" auto severity="secondary"
                        class="p-button-outlined" style="display: none;" ref="fileuploadRef" />
                    <img v-if="src " :src="src " alt="Image" class="shadow-md rounded-xl w-full sm:w-64 mt-1" />
                </div>
            </div>
            <div class="flex justify-end gap-2 mt-5">
                <Button :label="categoryForm.uuid ? 'Update Category' : 'Create Category'" @click="saveCategory"
                    :disabled="categoryForm.processing" icon="pi pi-check" />
            </div>
        </div>
    </div>
</template>


<script setup lang="ts">
import { useForm } from '@inertiajs/vue3';
import { computed, ref } from 'vue';
import storeorupdate from '../../../routes/admin/category/createoredit';
import AppLayout from '../../../Layouts/AppLayout.vue';
import { Head, usePage } from '@inertiajs/vue3';

const fileuploadRef = ref<any>(null);
const src = ref<string | null>(null);

interface CategoryForm {
    uuid?: string;
    name: string;
    slug: string;
    status: string;
    description?: string;
    meta_title?: string;
    meta_description?: string;
    featured_image?: string | null;
    [key: string]: any;
}

const { props } = usePage<{ category?: CategoryForm; appName: string }>();
const categoryForm = useForm<CategoryForm>({    
    uuid: props.category?.uuid || '',
    name: props.category?.name || '',
    slug: props.category?.slug || '',
    status: props.category?.status || 'active',
    description: props.category?.description || '',
    meta_title: props.category?.meta_title || '',
    meta_description: props.category?.meta_description || '',
    featured_image: null,
});
if (props?.category && props?.category?.featured_image) {   
    src.value = props.category.featured_image;
}
const AppName = computed(() => props.appName);

defineOptions({
    layout: AppLayout,
});
const catStatus = [
    { label: 'Active', value: 'active' },
    { label: 'Inactive', value: 'inactive' },
];

const categoryErrors = computed(() => categoryForm.errors as Record<string, any>);

const saveCategory = () => {
    const url = props.category && props.category.uuid
        ? storeorupdate.url(props.category.uuid)
        : storeorupdate.url();
    categoryForm.post(url, {
        forceFormData: true,
        onSuccess: () => {
            categoryForm.reset();
        },
    });
};

function onFileSelect(event: any) {
    const file = event.files[0];
    categoryForm.featured_image = file;
    const reader = new FileReader();
    reader.onload = async (e) => {
        const result = e.target?.result;
        src.value = typeof result === 'string' ? result : null;
    };
    reader.readAsDataURL(file);
}

</script>
