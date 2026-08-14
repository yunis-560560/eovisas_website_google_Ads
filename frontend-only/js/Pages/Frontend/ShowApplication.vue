<template>

    <Head>
        <title>
            Application Details - {{ application.token }}
        </title>
        <meta name="description"
            content="View details of the application including applicant information, status, payment details, and documents." />
    </Head>
    <div class="container mx-auto px-4 py-8">
        <div class="flex items-center justify-between mb-4">
            <h1 class="text-2xl font-semibold">
                Application Details
            </h1>

            <div class="flex gap-2">

                <!-- BACK -->
                <button
                    @click="goBack"
                    class="bg-black text-white px-4 py-2 rounded text-sm">
                    Back
                </button>

                <!-- EDIT -->
                <button
                    @click="editApplication(application.token)"
                    :disabled="application.is_expired || application.status !== 'pending'"
                    class="px-3 py-1 rounded text-sm border"
                    :class="
                        application.is_expired || application.status !== 'pending'
                            ? 'bg-red-100 border-red-300 text-red-700 cursor-not-allowed opacity-100'
                            : 'bg-black border-black text-white hover:bg-gray-800'
                    "
                >
                    Edit
                </button>

                <!-- DELETE -->
                <button
                    @click="deleteApplication(application.token)"
                    class="bg-black text-white px-4 py-2 rounded text-sm">
                    Delete
                </button>

            </div>
        </div>
        <!-- Applicant Information -->
        <Accordion :activeIndex="0" expandIcon="pi pi-chevron-down" collapseIcon="pi pi-chevron-up" multiple>

            <!-- Applicant Information -->
            <AccordionPanel value="0">
                <AccordionHeader class="bg-gray-50 p-3 rounded shadow-sm">
                    <span class="font-medium text-gray-700">Applicant Information</span>
                </AccordionHeader>
                <AccordionContent class="bg-white p-4 rounded-b shadow-inner">
                    <div class="grid grid-cols-1 gap-3 text-sm text-gray-600">
                        <div><strong>Name:</strong> {{ application.applicant_name }}</div>
                        <div><strong>Email:</strong> {{ application.applicant_email }}</div>
                        <div><strong>Phone:</strong> {{ application.applicant_phone || 'N/A' }}</div>
                        <div><strong>Application Token:</strong> {{ application.token }}</div>
                    </div>
                </AccordionContent>
            </AccordionPanel>

            <!-- Sub Application Info -->
            <!-- use application.subApplications -->
            <AccordionPanel v-if="application.subApplications && application.subApplications.length > 0"
                value="sub-applications">
                <AccordionHeader class="bg-gray-50 p-3 rounded shadow-sm">
                    <span class="font-medium text-gray-700">Sub Applications <span class="text-gray-500">({{
                        application.subApplications.length }})</span></span>
                </AccordionHeader>
                <AccordionContent class="bg-white p-4 rounded-b shadow-inner">
                    <div class="grid grid-cols-1 gap-3 text-sm text-gray-600">
                        <DataTable :value="application.subApplications" paginator :rows="5"
                            :rowsPerPageOptions="[5, 10, 20]" class="w-full" stripedRows>
                            <Column header="Applicant Name">
                                <template #body="{ data }">
                                    <div class="flex flex-col text-xs">
                                        <span class="font-semibold">{{ data.applicant_name }}</span>
                                        <span>{{ data.applicant_email }}</span>
                                        <span>{{ data.applicant_phone }}</span>
                                    </div>
                                </template>
                            </Column>
                            <Column field="status" header="Status" sortable>
                                <template #body="slotProps">
                                    <Tag :value="slotProps.data.status"
                                        :severity="getStatusSeverity(slotProps.data.status)" class="capitalize" />
                                </template>
                            </Column>
                            <Column field="uuid" header="View">
                                <template #body="slotProps">
                                    <Link :href="myApplications.url({ uuid: slotProps.data.uuid })">
                                    <Button label="View Details" icon="pi pi-eye" size="small" iconPos="right" />
                                    </Link>
                                </template>
                            </Column>
                        </DataTable>
                    </div>
                </AccordionContent>
            </AccordionPanel>

            <!-- Application Details -->
            <AccordionPanel value="1">
                <AccordionHeader class="bg-gray-50 p-3 rounded shadow-sm">
                    <span class="font-medium text-gray-700">Application Details</span>
                </AccordionHeader>
                <AccordionContent class="bg-white p-4 rounded-b shadow-inner">
                    <div class="grid grid-cols-1 gap-3 text-sm text-gray-600">
                        <div>
                            <strong>Visa Type:</strong>
                            <Tag :value="application.visa_type" severity="info" class="ml-2 capitalize" />
                        </div>
                        <div>
                            <strong>Status:</strong>
                            <Tag :value="application.status" :severity="getStatusSeverity(application.status)"
                                class="ml-2 capitalize" />
                        </div>
                        <div>
                            <strong>Submitted At:</strong> {{ new
                                Date(application.submitted_at).toLocaleDateString() }}
                        </div>
                        <div>
                            <strong>Last Updated By:</strong> <i class="text-gray-700">{{ application.updated_by &&
                                application.updated_by.name ? application.updated_by.name : 'N/A' }}</i> -
                            {{ new Date(application.updated_at).toLocaleString() }}
                        </div>
                        <div>
                            <strong>Assigned To: </strong>
                            <span v-if="application.assigned_to && application.assigned_to.name"
                                class="text-gray-700">{{
                                    application.assigned_to.name }}</span>
                            <span v-else class="text-gray-500">No staff assigned.</span>
                        </div>
                    </div>
                </AccordionContent>
            </AccordionPanel>

            <!-- Payment Details -->
            <AccordionPanel value="2">
                <AccordionHeader class="bg-gray-50 p-3 rounded shadow-sm">
                    <span class="font-medium text-gray-700">Payment Details</span>
                </AccordionHeader>
                <AccordionContent class="bg-white p-4 rounded-b shadow-inner">
                    <div class="grid grid-cols-1 gap-3 text-sm text-gray-600">
                        <div><strong>Application Token:</strong> {{ application.token }}</div>
                        <div>
                            <strong>Payment Status:</strong>
                            <Tag :value="application.payment_status"
                                :severity="getPaymentSeverity(application.payment_status)" class="ml-2 capitalize" />
                        </div>
                        <div><strong>Payment Method:</strong> {{ application.payment_method || 'N/A' }}</div>
                        <div><strong>Transaction ID:</strong> {{ application.transaction_id || 'N/A' }}</div>
                        <div>
                            <strong>Payment Date:</strong>
                            {{ application.payment_date ? formatDate(application.payment_date, 'datetime') : 'N/A'
                            }}
                        </div>
                        <div><strong>Currency:</strong> {{ application.currency || 'USD' }}</div>
                        <div><strong>Payment Amount:</strong> {{ application.payment_amount || 'N/A' }}</div>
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
                                <img :src="url" :alt="String(key)"
                                    class="w-32 object-cover rounded shadow hover:opacity-90 transition" />
                                <p class="text-sm text-center mt-1 text-gray-700 font-medium break-words">
                                    {{ formatLabel(String(key)) }}
                                </p>
                            </div>
                            <p v-if="Object.keys(application.meta_data).length === 0" class="text-gray-500">
                                No documents uploaded.
                            </p>
                        </div>
                    </div>
                </AccordionContent>
            </AccordionPanel>
            <!-- Form Data -->
            <AccordionPanel value="4">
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
                                    <div
                                        v-for="(column, columnIndex) in (section.columns || []).filter(col =>
                                            col.fields.some(f =>
                                                f.value !== null &&
                                                f.value !== '' &&
                                                !(Array.isArray(f.value) && f.value.length === 0)
                                            )
                                        )"
                                        :key="columnIndex"
                                        :class="getColSpanClass(section.layout, section.columns.length)"
                                        class="space-y-6">

                                        <div
                                            v-for="(field, fieldIndex) in (column.fields || []).filter(f =>
                                                f.value !== null &&
                                                f.value !== '' &&
                                                !(Array.isArray(f.value) && f.value.length === 0)
                                            )"
                                            :key="fieldIndex"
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

            <!-- Internal Details -->
            <AccordionPanel value="5">
                <AccordionHeader class="bg-gray-50 p-3 rounded shadow-sm">
                    <span class="font-medium text-gray-700">Internal Details</span>
                </AccordionHeader>
                <AccordionContent class="bg-white p-4 rounded-b shadow-inner">
                    <div class="grid grid-cols-1 gap-3 text-sm text-gray-600">
                        <div>
                            <b>Notes</b>: <span v-if="application.internal_notes">{{ application.internal_notes
                            }}</span>
                            <span v-else class="text-gray-500">No internal notes available.</span>
                        </div>
                        <div>
                            Internal Status:
                            <Tag v-if="application.internal_status"
                                :value="application.internal_status.replace('_', ' ')"
                                :severity="getInternalStatusSeverity(application.internal_status)"
                                class="ml-2 capitalize" />
                            <span v-else class="text-gray-500">No internal status available.</span>
                        </div>
                    </div>

                </AccordionContent>
            </AccordionPanel>

            <!-- Follow Up -->
            <AccordionPanel value="6">
                <AccordionHeader class="bg-gray-50 p-3 rounded shadow-sm">
                    <span class="font-medium text-gray-700">Follow Up <span class="text-gray-500">({{
                            application.follow_up.length
                            }})</span></span>
                </AccordionHeader>
                <AccordionContent class="bg-white p-4 rounded-b shadow-inner">
                    <div class="grid grid-cols-1 gap-3 text-sm text-gray-600">
                        <DataTable :value="application?.follow_up || []" paginator :rows="5"
                            :rowsPerPageOptions="[5, 10, 20]" class="w-full" stripedRows>
                            <Column field="action_date" header="Action Date" sortable>
                                <template #body="slotProps">
                                    <span class="text-gray-700">{{ formatDate(slotProps.data.action_date, 'date')
                                        }}</span>
                                </template>
                            </Column>
                            <Column field="action_taken" header="Action Taken" sortable />
                            <Column field="notes" header="Notes" sortable />
                            <Column field="staff_name" header="Action Taken By" sortable>
                                <template #body="slotProps">
                                    <span class="text-gray-700">
                                        {{ slotProps.data.staff_name || 'N/A' }} <br>
                                        <span v-if="slotProps.data.email">({{ slotProps.data.email }})</span>
                                    </span>
                                </template>
                            </Column>
                            <template #empty>
                                <div class="text-center text-gray-500">
                                    No follow-up actions found for this application.
                                </div>
                            </template>
                        </DataTable>
                    </div>
                </AccordionContent>
            </AccordionPanel>
        </Accordion>
    </div>

</template>
<script setup lang="ts">
import FrontLayout from '@/Layouts/FrontLayout.vue';
import myApplications from '../../routes/myApplications';
import { useForm, usePage, Head, Link } from '@inertiajs/vue3';
import { ref } from 'vue';
import { computed } from 'vue';
import { useToast } from 'primevue';

import { router } from '@inertiajs/vue3'

// BACK
const goBack = () => {
    window.history.back()
}

// EDIT
const editApplication = (token: string) => {
    router.visit(myApplications.edit.url(token))
}

// DELETE
const deleteApplication = (token: string) => {
    if (!confirm('Are you sure you want to delete this application?')) return

    router.delete(myApplications.destroy.url(token), {
        onSuccess: () => {
            router.visit('/my-applications')
        }
    })
}

const application = computed(() => usePage().props.application as Record<string, any>);
const showAssignDialog = ref(false);
const staff = computed<any[]>(() => usePage().props.staff as any[]);
const canApplicationStatusUpdate = computed(() => usePage().props.canApplicationStatusUpdate as boolean);
const canAssignApplication = computed(() => usePage().props.canAssignApplication as boolean);
const canApplicationFollowUp = computed(() => usePage().props.canApplicationFollowUp as boolean);
const toast = useToast();
defineOptions({
    layout: FrontLayout
});
const getSelectedOption = (value: string) => {
    return staff.value.find(option => option.id === value);
};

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

const followUpForm = useForm({
    action_date: null as Date | null,
    action_taken: '',
    notes: '',
});

const showFollowUpDialogfn = () => {
    followUpForm.action_date = null;
    followUpForm.action_taken = '';
    followUpForm.notes = '';
    showFollowUpDialog.value = true;
};

const showAssignDialogfn = (application: Record<string, any>) => {
    assignForm.assigned_to = application.assigned_to ? application.assigned_to.id : '';
    assignForm.uuid = application.uuid;
    showAssignDialog.value = true;
};

const getInternalStatusSeverity = (status: string): 'success' | 'info' | 'warn' | 'secondary' | 'danger' => {
    switch (status) {
        case 'new':
            return 'secondary';
        case 'in_progress':
            return 'warn';
        case 'on_hold':
            return 'warn';
        case 'escalated':
            return 'danger';
        case 'closed':
            return 'success';
        default:
            return 'secondary';
    }
};

const assignForm = useForm({
    assigned_to: '',
    uuid: ''
});

const getStatusSeverity = (status: string): 'success' | 'warn' | 'danger' | 'info' => {
    switch (status) {
        case 'approved':
            return 'success';
        case 'rejected':
            return 'danger';
        case 'pending':
            return 'warn';
        case 'completed':
            return 'info';
        default:
            return 'info';
    }
};
const getPaymentSeverity = (status: string): 'success' | 'warn' | 'danger' | 'info' => {
    switch (status) {
        case 'paid':
            return 'success';
        case 'pending':
            return 'warn';
        case 'failed':
            return 'danger';
        case 'unpaid':
            return 'warn';
        default:
            return 'info';
    }
};
const formatLabel = (key: string) => {
    // Convert camelCase to "Capitalized Words"
    return key
        .replace(/([A-Z])/g, ' $1')
        .replace(/^./, str => str.toUpperCase());
}
const dialogVisible = ref(false)
const showFollowUpDialog = ref(false);
const selectedImageUrl = ref('')
const selectedImageLabel = ref('')
const showImage = (url: string, label: string) => {
    selectedImageUrl.value = url
    selectedImageLabel.value = label
    dialogVisible.value = true
}
const getColSpanClass = (layout: number, columnsLength: number): string => {
    const span = Math.max(1, Math.floor(layout / columnsLength));
    switch (span) {
        case 1: return 'sm:col-span-1';
        case 2: return 'sm:col-span-2';
        case 3: return 'sm:col-span-3';
        case 4: return 'sm:col-span-4';
        case 5: return 'sm:col-span-5';
        case 6: return 'sm:col-span-6';
        default: return 'sm:col-span-1';
    }
};

const statusOptionsForForm = [
    { label: 'Pending', value: 'pending' },
    { label: 'Approved', value: 'approved' },
    { label: 'Rejected', value: 'rejected' },
    { label: 'Completed', value: 'completed' }
];

const internalStatusOptionsForForm = [
    { label: 'New', value: 'new' },
    { label: 'In Progress', value: 'in_progress' },
    { label: 'On Hold', value: 'on_hold' },
    { label: 'Escalated', value: 'escalated' },
    { label: 'Closed', value: 'closed' }
];

const showUpdateStatusDialog = (application: Record<string, any>) => {
    updateStatusForm.status = application.status;
    updateStatusForm.internal_status = application.internal_status;
    updateStatusForm.notes = '';
    updateStatusForm.uuid = application.uuid;
    showUpdateDialog.value = true;
};

const showUpdateDialog = ref(false);

const updateStatusForm = useForm({
    status: '',
    notes: '',
    internal_status: '',
    uuid: ''
});

const downloadImage = (url: string) => {
    const link = document.createElement('a');
    link.href = url;
    link.download = url.split('/').pop() || 'image';
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
};
</script>
