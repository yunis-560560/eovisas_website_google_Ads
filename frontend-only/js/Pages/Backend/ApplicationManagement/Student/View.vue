<script lang="ts" setup>
import { useForm, usePage, Head } from '@inertiajs/vue3';
import AppLayout from '../../../../Layouts/AppLayout.vue';
import { computed, ref } from 'vue';
import updateRoute from '../../../../routes/admin/student-applications/view';
import { useToast } from 'primevue';

const application = computed(() => {
    return usePage().props.application as any;
});

const studentApplicationsStatusUpdate = computed(() => {
    return usePage().props.studentApplicationsStatusUpdate as any;
});
const dialogVisible = ref(false)
const selectedImageUrl = ref('')
const selectedImageLabel = ref('')
defineOptions({
    layout: AppLayout
});

const getColSpanClass = (layout: number, columnsLength: number): string => {
    const span = Math.max(1, Math.floor(layout / columnsLength));
    switch (span) {
        case 1: return 'sm:col-span-1';
        case 2: return 'sm:col-span-2';
        case 3: return 'sm:col-span-3';
        case 4: return 'sm:col-span-4';
        case 5: return 'sm:col-span-5';
        case 6: return 'sm:col-span-6';
        // etc.
        default: return 'sm:col-span-1';
    }
};
const formatLabel = (key: string) => {
    // Convert camelCase to "Capitalized Words"
    return key
        .replace(/([A-Z])/g, ' $1')
        // Remove underscores and hyphens
        .replace(/[_-]/g, ' ')
        .replace(/^./, str => str.toUpperCase());
}
const formatDate = (value: string | Date, type: 'date' | 'time' | 'datetime'): string => {
    if (!value) return '';
    const date = new Date(value);
    switch (type) {
        case 'date':
            return date.toLocaleDateString('en-US');
        case 'time':
            return date.toLocaleTimeString('en-US');
        case 'datetime':
            return date.toLocaleString('en-US');
        default:
            return '';
    }
}
const showImage = (url: string, label: string) => {
    selectedImageUrl.value = url
    selectedImageLabel.value = label
    dialogVisible.value = true
}
const toast = useToast();

const form = useForm({
    status: application.value.status,
    notes: application.value.notes || ''
});

const submitAction = () => {
    form.post(updateRoute.url({ uuid: application.value.uuid }), {
        onSuccess: () => {
        },
        onError: (errors) => {
            console.error('Error updating application:', errors);
            toast.add({
                severity: 'error',
                summary: 'Error',
                detail: 'Failed to update application. Please try again.',
                life: 3000,
                group: 'br'
            });
        }
    });
};
</script>

<template>
    <Dialog v-model:visible="dialogVisible" modal header="Document Preview" :style="{ width: '50vw' }" :closable="true"
        :dismissableMask="true">
        <div class="flex flex-col items-center">
            <template v-if="selectedImageLabel.toLowerCase().endsWith('pdf')">
                <iframe :src="selectedImageUrl" class="w-full h-[70vh] rounded shadow" frameborder="0"></iframe>
            </template>
            <template v-else>
                <img :src="selectedImageUrl" :alt="selectedImageLabel"
                    class="max-h-[70vh] object-contain rounded shadow" />
            </template>
            <div class="mt-3 flex flex-row items-center gap-2">
                <p class="text-gray-600 font-medium">
                    {{ formatLabel(selectedImageLabel) }}
                </p>
                <Button :label="'Download'" icon="pi pi-download"
                    class="bg-blue-500 border-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 hover:border-blue-600 transition"
                    :href="selectedImageUrl" download severity="contrast" size="small" type="button" />
            </div>
        </div>
    </Dialog>
    <Accordion :activeIndex="0" expandIcon="pi pi-chevron-down" collapseIcon="pi pi-chevron-up" multiple>
        <AccordionPanel value="0">
            <AccordionHeader class="bg-gray-50 p-3 rounded shadow-sm">
                <span class="font-medium text-gray-700">Applicant Information</span>
            </AccordionHeader>
            <AccordionContent class="bg-white p-4 rounded-b shadow-inner">
                <div class="grid grid-cols-1 gap-3 text-sm text-gray-600">
                    <div><strong>Name:</strong> {{ application?.user?.name }}</div>
                    <div><strong>Email:</strong> {{ application?.user?.email }}</div>
                    <div><strong>Phone:</strong> {{ application?.user?.phone || 'N/A' }}</div>
                    <div><strong>Application Token:</strong> {{ application.application_token }}</div>
                </div>
            </AccordionContent>
        </AccordionPanel>
        <!-- Documents -->
        <AccordionPanel value="3">
            <AccordionHeader class="bg-gray-50 p-3 rounded shadow-sm">
                <span class="font-medium text-gray-700">Documents</span>
            </AccordionHeader>
            <AccordionContent class="bg-white p-4 rounded-b shadow-inner">
                <div>
                    <div class="flex flex-wrap gap-4 mt-2">
                        <div v-for="(url, key) in application.meta_data_urls" :key="key" class="w-32 cursor-pointer"
                            @click="showImage(url, String(key))">
                            <!-- if key ends with pdf then show link to open it, else show image -->
                            <template v-if="String(key).toLowerCase().endsWith('pdf')">
                                <div
                                    class="w-32 h-32 flex items-center justify-center bg-gray-100 rounded shadow hover:bg-gray-200 transition">
                                    <span class="pi pi-file-pdf text-4xl text-red-600"></span>
                                    <span class="sr-only">Open PDF</span>
                                </div>
                            </template>
                            <template v-else>
                                <img :src="url" :alt="String(key)"
                                    class="w-32 h-32 object-cover rounded shadow hover:opacity-90 transition" />
                            </template>
                            <p class="text-sm text-center mt-1 text-gray-700 font-medium break-words">
                                {{ formatLabel(String(key)) }}
                            </p>
                        </div>
                        <p v-if="Object.keys(application.documents).length === 0" class="text-gray-500">
                            No documents uploaded.
                        </p>
                    </div>
                </div>
            </AccordionContent>
        </AccordionPanel>
        <AccordionPanel value="1">

            <AccordionHeader class="bg-gray-50 p-3 rounded shadow-sm">
                <span class="font-medium text-gray-700">
                    Form Filled by Applicant
                </span>
            </AccordionHeader>
            <AccordionContent class="bg-white p-4 rounded-b shadow-inner">
                <div class="mt-2">
                    <div class="space-y-6">
                        <div v-for="(section, sectionIndex) in application.form_data" :key="sectionIndex"
                            :class="section.heading === 'above' ? 'mb-6' : 'mb-8'">

                            <!-- Section Heading using PrimeVue Divider -->
                            <Divider v-if="section.heading !== 'above'" type="dashed" class="mb-4 text-gray-800">
                                <h2 class="text-xl font-semibold text-gray-800">{{ section.heading }}</h2>
                            </Divider>

                            <!-- Columns grid -->
                            <div :class="`grid gap-6 sm:grid-cols-${section.layout}`">
                                <div v-for="(column, columnIndex) in section.columns" :key="columnIndex"
                                    :class="getColSpanClass(section.layout, section.columns.length)" class="space-y-6">

                                    <div v-for="(field, fieldIndex) in column.fields" :key="fieldIndex"
                                        class="space-y-2">
                                        <label :for="field.label" class="block text-sm font-semibold text-gray-700">
                                            {{ field.label }}
                                            <span v-if="field.required" class="text-red-600">*</span>
                                        </label>

                                        <!-- Display logic using a single <span> -->
                                        <span class="block text-sm text-gray-700">
                                            <!-- If file, show link -->
                                            <template v-if="field.type === 'file'">
                                                <a :href="field.value" target="_blank"
                                                    class="text-blue-600 hover:underline">
                                                    {{ field.value.split('/').pop() }}
                                                </a>
                                            </template>

                                            <!-- If date/time/datetime, format it -->
                                            <template v-else-if="['date', 'time', 'datetime'].includes(field.type)">
                                                <span class="text-gray-400">{{ formatDate(field.value,
                                                    field.type) }}</span>
                                            </template>
                                            <template v-else-if="['dob'].includes(field.type)">
                                                <span class="text-gray-400">
                                                    {{ formatDate(field.value, 'date') }}
                                                </span>
                                                <template v-if="field.birth_certificate">
                                                    <Button label="View Birth Certificate" icon="pi pi-eye"
                                                        class="ml-2 bg-blue-500 border-blue-500 text-xs px-3 py-1 hover:bg-blue-600 hover:border-blue-600 transition"
                                                        @click="showImage(field.birth_certificate, 'Birth Certificate')"
                                                        size="small" type="button" />
                                                </template>
                                            </template>

                                            <!-- Fallback for other types -->
                                            <template v-else>
                                                {{ field.value }}
                                            </template>
                                        </span>
                                    </div>

                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </AccordionContent>
        </AccordionPanel>
    </Accordion>

    <Head>
        <title>Application Details - {{ application?.user?.name }}</title>
        <meta name="description" content="View details of the student application." />
    </Head>

    <!-- Action Form Contains status/notes(quill editor)-->
    <div class="mt-6" v-if="application && studentApplicationsStatusUpdate">
        <h2 class="text-xl font-semibold text-gray-800 mb-4">Application Actions</h2>
        <form @submit.prevent="submitAction" class="space-y-4">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                    <label for="notes" class="block text-sm font-semibold text-gray-700 mb-1">Notes</label>
                    <Editor v-model="form.notes" id="notes" class="w-full h-32"
                        placeholder="Add any notes or comments here..." />
                </div>
                <div class="">
                    <label for="status" class="block text-sm font-semibold text-gray-700 mb-1">Status</label>
                    <Select v-model="form.status" :options="[
                        { label: 'Pending', value: 'pending' },
                        { label: 'Processed', value: 'processed' },
                        { label: 'Approved', value: 'approved' },
                        { label: 'Rejected', value: 'rejected' },
                        { label: 'Completed', value: 'completed' }
                    ]" id="status" placeholder="Select Status" class="w-100" optionLabel="label" optionValue="value" />

                    <br>
                    <Button type="submit" label="Submit Action" icon="pi pi-check" severity="contrast" class="mt-6"
                        size="small" />
                </div>
            </div>
        </form>
    </div>
</template>
