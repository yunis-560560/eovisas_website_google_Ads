<template>

    <Head>
        <title>
            {{ page?.uuid ? 'Edit' : 'Create' }} Page - {{ AppName }}
        </title>
    </Head>

    <div class="p-6 mx-auto">
        <div class="bg-white rounded-2xl shadow p-6 space-y-6">
            <h2 class="text-2xl font-bold mb-4">
                {{ page?.uuid ? 'Edit' : 'Create' }} Page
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
            </div>

            <div>
                <label for="content" class="block text-sm font-medium text-gray-700">Content</label>
                <Editor id="content" v-model="form.content" editorStyle="height: 320px" class="mt-1" />
            </div>
            <div class="flex items-center mt-4">
                <label for="is_policy_page" class="ml-2 text-sm font-medium text-gray-700">Is Policy Page</label>
                <InputSwitch id="is_policy_page" v-model="form.is_policy_page" class="ml-2" />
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
                    <InputChips id="tags" v-model="form.meta_keywords" class="mt-1 w-full" />
                </div>
            </div>
            <div>
                <label for="meta_description" class="block text-sm font-medium text-gray-700">Meta
                    Description</label>
                <Textarea id="meta_description" v-model="form.meta_description" rows="3" class="mt-1 w-full" />
            </div>
        </div>

        <div class="flex justify-end mt-8">
            <Button icon="pi pi-check" :label="page?.uuid ? 'Update Page' : 'Create Page'"
            severity="contrast"
                class="p-button-success px-6 py-2 rounded-lg" @click="submitForm" :disabled="form.processing" />
        </div>
    </div>
</template>
<script setup lang="ts">
import { usePage, Head, useForm, router } from '@inertiajs/vue3';
import AppLayout from '../../../Layouts/AppLayout.vue';
import { computed } from 'vue';
import pageCreateOrUpdate from '../../../routes/admin/pages/pagestoreorupdate'

const props = usePage<{
    appName: string;
    page?: page;
}>().props;

interface page {
    title?: string;
    slug?: string;
    content?: string;
    meta_title?: string;
    meta_description?: string;
    uuid?: string;
    is_policy_page?: boolean;
    meta_keywords?: string | string[];
}
const AppName = computed(() => props.appName);

defineOptions({
    layout: AppLayout,
});

const page = computed(() => props.page || null);
const form = useForm({
    title: page.value?.title || '',
    slug: page.value?.slug || '',
    content: page.value?.content || '',
    image: null as File | null,
    meta_title: page.value?.meta_title || '',
    meta_description: page.value?.meta_description || '',
    is_policy_page: page.value?.is_policy_page || false,
    meta_keywords: Array.isArray(page.value?.meta_keywords) ? page.value?.meta_keywords : (page.value?.meta_keywords ? [page.value.meta_keywords] : []),
});


const submitForm = () => {
    const url = props.page && props.page.uuid
        ? pageCreateOrUpdate.url(props.page.uuid)
        : pageCreateOrUpdate.url();

    form.post(url, {
        forceFormData: true,
        onSuccess: () => {
            form.reset();
        },
    });
};

const errors = computed(() => {
    return form.errors;
});

</script>
