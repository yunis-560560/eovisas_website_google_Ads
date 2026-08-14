<template>

    <Head>
        <title>
            {{ tutorial?.uuid ? 'Edit' : 'Create' }} Tutorial - {{ AppName }}
        </title>
    </Head>

    <div class="p-6 mx-auto">
        <div class="bg-white rounded-2xl shadow p-6 space-y-6">
            <h2 class="text-2xl font-bold mb-4">
                {{ tutorial?.uuid ? 'Edit' : 'Create' }} Tutorial
            </h2>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label for="title" class="block text-sm font-medium text-gray-700">Title</label>
                    <InputText id="title" v-model="form.title" class="mt-1 w-full" />
                    <span v-if="errors.title" class="text-red-500 text-sm">{{ errors.title }}</span>
                </div>
                <div>
                    <label for="link" class="block text-sm font-medium text-gray-700">Link</label>
                    <InputText id="link" v-model="form.link" class="mt-1 w-full" />
                    <span v-if="errors.link" class="text-red-500 text-sm">{{ errors.link }}</span>
                </div>
            </div>

        </div>

        <div class="flex justify-end mt-8">
            <Button icon="pi pi-check" :label="tutorial?.uuid ? 'Update Tutorial' : 'Create Tutorial'"
            severity="contrast"
                class="p-button-success px-6 py-2 rounded-lg" @click="submitForm" :disabled="form.processing" />
        </div>
    </div>
</template>
<script setup lang="ts">
import { usePage, Head, useForm, router } from '@inertiajs/vue3';
import AppLayout from '../../../Layouts/AppLayout.vue';
import { computed } from 'vue';
import tutorialCreateOrUpdate from '../../../routes/admin/tutorials/tutorialstoreorupdate'

const props = usePage<{
    appName: string;
    tutorial?: tutorial;
}>().props;

interface tutorial {
    title?: string;
    link?: string;
}
const AppName = computed(() => props.appName);

defineOptions({
    layout: AppLayout,
});

const tutorial = computed(() => props.tutorial || null);
const form = useForm({
    title: tutorial.value?.title || '',
    link: tutorial.value?.link || '',
});


const submitForm = () => {
    const url = props.tutorial && props.tutorial.uuid
        ? tutorialCreateOrUpdate.url(props.tutorial.uuid)
        : tutorialCreateOrUpdate.url();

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
