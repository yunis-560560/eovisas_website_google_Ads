<template>
    <div class="p-6">

        <Head>
            <title>Application Management</title>
            <meta name="description" content="Manage visa applications efficiently." />
        </Head>

        <div class="flex items-center justify-between mb-4">
            <h1 class="text-2xl font-semibold">Applications</h1>
            <div class="flex items-center space-x-2">
                <InputText v-model="search" @keyup.enter="updateUrl" placeholder="Search applications..."
                    class="w-64" />
                <InputText
                    v-model="fromDate"
                    type="date"
                    class="w-44"
                />

                <InputText
                        v-model="toDate"
                        type="date"
                        class="w-44"
                />
                <Select v-model="status" :options="statusOptions" optionLabel="label" optionValue="value"
                    @change="updateUrl" class="w-48" placeholder="Select Status" />
                <Button label="Search" @click="updateUrl"
                    class="bg-blue-600 border-blue-600 hover:bg-blue-700 hover:border-blue-700" />
            </div>
        </div>

        <DataTable :value="applications.data" paginator :rows="applications.per_page" :totalRecords="applications.total"
            :first="(applications.current_page - 1) * applications.per_page" lazy :loading="false" @page="onPageChange"
            class="w-full">
            <Column field="token" header="Application Token" class="text-xs">
                <template #body="{ data }">
                    <div class="flex flex-col items-start gap-0.5 ">
                        <span class="font-mono">{{ data.token }}</span>
                        <span :class="{
                            'bg-blue-100 text-blue-800': data.current_step === 0,
                            'bg-yellow-100 text-yellow-800': data.current_step === 1,
                            'bg-green-100 text-green-800': data.current_step === 2,
                            'bg-gray-100 text-gray-800': data.current_step !== 0 && data.current_step !== 1 && data.current_step !== 2
                        }" class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs capitalize font-medium">
                            {{
                                data.current_step === 0
                                    ? 'Form Fill Up Pending'
                                    : data.current_step === 1
                                        ? 'Payment Pending'
                                        : data.current_step === 2
                                            ? 'Payment Completed'
                                            : 'Unknown Step'
                            }}
                        </span>
                    </div>
                </template>
            </Column>
            <Column header="Applicant">
                <template #body="{ data }">
                    <div class="flex flex-col text-xs">
                        <span class="font-semibold">{{ data.applicant_name }}</span>
                        <span>{{ data.applicant_email }}</span>
                        <span>{{ data.applicant_phone }}</span>
                    </div>
                </template>
            </Column>
            <Column field="visa_type" header="Country">
                <template #body="{ data }">
                    <div class="flex flex-col items-start gap-0.5 ">
                        <span class="font-semibold text-sm">{{ data?.country?.name }}</span>
                        <span class="text-xs">Visa Fee: {{ data?.country?.visa_fee }}</span>
                        <!-- <span class="text-xs">Service Fee: {{ data?.country?.service_fee }}</span> -->
                        <span
                            class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 capitalize">
                            {{ data?.visa_type }}
                        </span>
                    </div>
                </template>
            </Column>
            <Column field="status" header="Status" sortable>
                <template #body="{ data }">
                    <div class="flex flex-col items-start gap-1">

                        <!-- Status + Upload Icon Row -->
                        <div class="flex items-center gap-2">
                            
                            <!-- Status Badge -->
                            <span :class="{
                                'bg-green-100 text-green-800': data?.status === 'approved' || data?.status === 'completed',
                                'bg-yellow-100 text-yellow-800': data?.status === 'pending',
                                'bg-orange-100 text-orange-800': data?.status === 'processed',
                                'bg-red-100 text-red-800': data?.status === 'rejected'
                            }"
                            class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs capitalize font-medium">
                                {{ data.status }}
                            </span>

                            <!-- ✅ Upload Icon (ONLY for approved/completed) -->
                            <Button
                                v-if="['approved', 'completed'].includes(data?.status)"
                                icon="pi pi-upload"
                                class="p-button-text p-button-sm"
                                severity="contrast"
                                @click="openUploadModal(data)"
                                v-tooltip.top="'Upload Document'"
                            />
                            <Button
                                v-if="data.document"
                                icon="pi pi-eye"
                                class="p-button-text p-button-sm"
                                severity="info"
                                @click="openDocument(data.document)"
                                v-tooltip.top="'View Document'"
                            />
                        </div>

                        <!-- Submitted Date -->
                        <span v-if="data.submitted_at" class="text-xs text-gray-500">
                            Submit: <b>{{ new Date(data.submitted_at).toLocaleDateString() }}</b>
                        </span>

                        <!-- Not Submitted -->
                        <span v-else>
                            <em class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 capitalize">
                                Not submitted
                            </em>
                        </span>

                    </div>
                </template>
            </Column>
            <Column field="assignedTo.name" header="Assigned To">
                <template #body="{ data }">
                    <div class="flex flex-col items-start gap-0.5 " v-if="data.assigned_to">
                        <span class="font-semibold text-sm">{{ data.assigned_to.name }}</span>
                        <span class="text-xs">{{ data.assigned_to.email }}</span>
                    </div>
                    <div class="flex flex-col items-start gap-0.5 " v-else>
                        <Button icon="pi pi-user" label="Assign" size="small" class="p-button-sm"
                            v-if="canAssignApplication" @click="showAssignDialogfn(data)" />
                    </div>
                </template>
            </Column>
            <Column field="actions" header="Actions">
                <template #body="{ data }">
                    <Link :href="applicationManagement.url({ uuid: data.uuid })" class="text-blue-600 hover:underline"
                        title="View Application Details" v-if="canApplicationView">
                    <Button icon="pi pi-eye" size="small" />
                    </Link>
                    <Button icon="pi pi-pencil" class="ml-2" size="small" @click="showUpdateStatusDialog(data)"
                        title="Update Application Status" v-if="canApplicationStatusUpdate" />
                    <Button icon="pi pi-copy" class="ml-2" size="small"
                        v-if="canApplicationView && data.current_step != 2 && data.status == 'pending'"
                        title="Copy Application URL" @click="copyApplicationUrl(data.url)" />
                </template>
            </Column>
        </DataTable>
    </div>
    <!--  Show update application status Dialog -->
    <Dialog header="Update Application Status" v-model:visible="showUpdateDialog" modal>
        <p>Are you sure you want to update the status of this application?</p>
        <p class="mt-2 capitalize">Current Status: <strong>{{ updateStatusForm.status }}</strong></p>
        <div class="w-full">
            <Textarea v-model="updateStatusForm.notes" placeholder="Add notes (optional)" class="mt-2 w-full"
                rows="3" />
            <span v-if="updateStatusFormError.notes" :message="updateStatusFormError.notes" />
        </div>
        <Select v-model="updateStatusForm.status" :options="statusOptionsForForm" optionLabel="label"
            optionValue="value" class="w-full mt-2" placeholder="Select New Status" />
        <span v-if="updateStatusFormError.status" :message="updateStatusFormError.status" />
        <Button label="Save" @click="saveStatus" class="mt-5" />
    </Dialog>
    <!-- Assign Application Dialog -->
    <Dialog header="Assign Application" v-model:visible="showAssignDialog" modal>
        <p>Assign this application to a staff member.</p>
        <Dropdown v-model="assignForm.assigned_to" :options="staff" optionLabel="name" optionValue="id"
            class="w-full mt-2" placeholder="Select Staff Member">
            <template #option="slotProps">
                <div class="flex items-center gap-2">
                    <img v-if="slotProps.option.avatar" :src="slotProps.option.avatar" alt="avatar"
                        class="w-6 h-6 rounded-full object-cover" />
                    <span>{{ slotProps.option.name }}</span>
                </div>
            </template>
            <template #value="slotProps">
                <div class="flex items-center gap-2" v-if="slotProps.value">
                    <img v-if="getSelectedOption(slotProps.value)?.avatar"
                        :src="getSelectedOption(slotProps.value)?.avatar" alt="avatar"
                        class="w-6 h-6 rounded-full object-cover" />
                    <span>{{ getSelectedOption(slotProps.value)?.name }}</span>
                </div>
                <span v-else class="text-gray-400">Select Staff Member</span>
            </template>
        </Dropdown>

        <Button label="Assign" @click="assignApplication" class="mt-5" />
    </Dialog>

    <Dialog v-model:visible="showUploadModal" modal header="Upload Document" :style="{ width: '400px' }">

        <div class="space-y-4">

            <p class="text-sm text-gray-600">
                Upload document for:
                <b>#{{ selectedApplication?.token }}</b>
            </p>

            <!-- Upload -->
            <FileUpload
                mode="basic"
                customUpload
                auto
                chooseLabel="Select File"
                @select="onUploadFileChange"
                style="width: 100%"
            />

            <!-- ✅ Preview Section -->
            <div v-if="uploadFile" class="border rounded-lg p-3 bg-gray-50 space-y-2">

                <div class="flex justify-between items-center">
                    <span class="text-sm font-medium text-gray-700">Selected File</span>
                    <Button label="Remove" size="small" severity="secondary" @click="removeUploadFile" />
                </div>

                <div class="flex items-center gap-3">
                    
                    <!-- Image Preview -->
                    <img 
                        v-if="filePreview"
                        :src="filePreview"
                        class="w-16 h-16 object-cover rounded border"
                    />

                    <!-- File Info -->
                    <div class="text-sm text-gray-600">
                        {{ uploadFile.name }}
                    </div>

                </div>
            </div>

            <!-- Error -->
            <p v-if="uploadError" class="text-red-500 text-sm">
                {{ uploadError }}
            </p>

            <!-- Actions -->
            <div class="flex justify-end gap-2 pt-3">
                <Button label="Cancel" severity="secondary" @click="showUploadModal = false" />
                <Button label="Upload" :loading="uploading" @click="submitUpload" />
            </div>

        </div>

    </Dialog>
</template>

<script setup lang="ts">
import AppLayout from '@/Layouts/AppLayout.vue';
import { usePage, Link, Head, router, useForm } from '@inertiajs/vue3';
import { computed, ref, watch } from 'vue';
import applicationManagement from '../../../routes/admin/application-management/view';
import assignStaff from '../../../routes/admin/application-management/assign-staff';
import applicationManagementIndex from '../../../routes/admin/application-management';
import applicationManagementStatusUpdate from '../../../routes/admin/application-management/status-update';
import { useToast } from 'primevue';
const toast = useToast();
const canApplicationStatusUpdate = computed(() => usePage().props.canApplicationStatusUpdate);
const canApplicationView = computed(() => usePage().props.canApplicationView);
const canAssignApplication = computed(() => usePage().props.canAssignApplication);
const staff = computed<any[]>(() => usePage().props.staff as any[]);
    
defineOptions({
    layout: AppLayout
});

const copyApplicationUrl = (url: string) => {
    try {
        navigator.clipboard.writeText(url);
        toast.add({ severity: 'success', summary: 'Success', detail: 'Application URL copied to clipboard.', life: 2000, group: 'br' });
    } catch (error) {
        toast.add({ severity: 'error', summary: 'Error', detail: 'Failed to copy application URL.', life: 2000, group: 'br' });
    }
};

const getSelectedOption = (value: string) => {
    return staff.value.find(option => option.id === value);
};

const showUpdateStatusDialog = (application: Application) => {
    updateStatusForm.status = application.status;
    updateStatusForm.notes = '';
    updateStatusForm.uuid = application.uuid;
    showUpdateDialog.value = true;
};

const showAssignDialogfn = (application: Application) => {
    assignForm.assigned_to = '';
    assignForm.uuid = application.uuid;
    showAssignDialog.value = true;
};

const showAssignDialog = ref(false);

const assignForm = useForm({
    assigned_to: '',
    uuid: ''
});

const assignApplication = () => {
    if (!assignForm.assigned_to) {
        toast.add({ severity: 'error', summary: 'Error', detail: 'Please select a staff member to assign the application.', life: 2000, group: 'br' });
        return;
    }

    assignForm.post(assignStaff.url({ uuid: assignForm.uuid }), {
        onSuccess: () => {
            showAssignDialog.value = false;
            updateUrl();
            toast.add({ severity: 'success', summary: 'Success', detail: 'Application assigned successfully.', life: 2000, group: 'br' });
        },
        onError: (errors) => {
            showAssignDialog.value = true;
            toast.add({ severity: 'error', summary: 'Error', detail: 'Failed to assign application.', life: 2000, group: 'br' });
        },
        preserveScroll: true,
    });
};

const showUpdateDialog = ref(false);

const updateStatusForm = useForm({
    status: '',
    notes: '',
    uuid: ''
});

const saveStatus = () => {
    updateStatusForm.post(applicationManagementStatusUpdate.url(
        { uuid: updateStatusForm.uuid }
    ), {
        onSuccess: () => {
            showUpdateDialog.value = false;
            updateUrl();
            toast.add({ severity: 'success', summary: 'Success', detail: 'Application status updated successfully.', life: 2000, group: 'br' });
        },
        onError: (errors) => {
            showUpdateDialog.value = true;
            toast.add({ severity: 'error', summary: 'Error', detail: 'Failed to update application status.', life: 2000, group: 'br' });
        },
        preserveScroll: true,
    });
};

const updateStatusFormError = computed(() => {
    return updateStatusForm.errors;
});

interface Application {
    uuid: string;
    applicant_name: string;
    applicant_email: string;
    applicant_phone: string;
    visa_type: string;
    country: {
        name: string;
        visa_fee: string;
        service_fee: string;
    };
    status: string;
    assigned_to: {
        name: string;
        email: string;
    } | null;
    current_step: number; // 0 for new application, 1 for first step, 2 for payment step last step
    submitted_at: string;
}

const statusOptions = [
    { label: 'All', value: 'all' },
    { label: 'Pending', value: 'pending' },
    { label: 'Processed', value: 'processed' },
    { label: 'Approved', value: 'approved' },
    { label: 'Rejected', value: 'rejected' },
    { label: 'Completed', value: 'completed' }
];

const statusOptionsForForm = [
    { label: 'Pending', value: 'pending' },
    { label: 'Processed', value: 'processed' },
    { label: 'Approved', value: 'approved' },
    { label: 'Rejected', value: 'rejected' },
    { label: 'Completed', value: 'completed' }
];

interface ApplicationsPagination {
    data: Application[];
    per_page: number;
    total: number;
    current_page: number;
}

const props = defineProps<{
    applications: ApplicationsPagination;
}>();

const applications = computed(() => props.applications);

const search = ref<string>(new URLSearchParams(window.location.search).get('search') || '');
const status = ref<string>(new URLSearchParams(window.location.search).get('status') || 'all');
const page = ref<number>(Number(new URLSearchParams(window.location.search).get('page')) || 1);

    const fromDate = ref<string>(
    new URLSearchParams(window.location.search).get('from_date') || ''
);

const toDate = ref<string>(
    new URLSearchParams(window.location.search).get('to_date') || ''
);

const updateUrl = () => {
    // Show please wait message
    toast.add({ severity: 'info', summary: 'Updating', detail: 'Please wait while we update the application list.', life: 2000, group: 'br' });
    router.get(applicationManagementIndex.url(), {
        search: search.value,
        status: status.value,
        from_date: fromDate.value,
        to_date: toDate.value,
        page: 1, // reset to page 1 on new search/filter
    }, {
        preserveState: true,
        preserveScroll: true,
    });
};

const onPageChange = (event: any) => {

    const newPage = event.first / applications.value.per_page + 1;
    router.get(applicationManagementIndex.url(), {
        search: search.value,
        status: status.value,
        from_date: fromDate.value,
        to_date: toDate.value,
        page: newPage,
    }, {
        preserveState: true,
        preserveScroll: true,
    });
    toast.add({ severity: 'info', summary: 'Page Changed', detail: `You are now on page ${newPage}.`, life: 3000, group: 'br' });
};

const showUploadModal = ref(false);
const selectedApplication = ref<any>(null);
const uploadFile = ref<File | null>(null);
const uploadError = ref('');
const uploading = ref(false);

const filePreview = ref<string | null>(null);

const openUploadModal = (row: any) => {
    selectedApplication.value = row;
    uploadFile.value = null;
    uploadError.value = '';
    showUploadModal.value = true;
};

const onUploadFileChange = (event: any) => {
    const file = event.files?.[0] || event.target?.files?.[0];

    if (file) {
        uploadFile.value = file;
        uploadError.value = '';

        // remove old preview
        if (filePreview.value) {
            URL.revokeObjectURL(filePreview.value);
        }

        // create preview ONLY for images
        if (file.type.startsWith('image/')) {
            filePreview.value = URL.createObjectURL(file);
        } else {
            filePreview.value = null;
        }
    }
};

const submitUpload = () => {
    if (!uploadFile.value) {
        uploadError.value = 'Please select a file';
        return;
    }

    uploading.value = true;

    const formData = new FormData();
    formData.append('document', uploadFile.value);
    formData.append('application_id', selectedApplication.value.token);

    router.post('upload-document', formData, {
        forceFormData: true,
        onSuccess: () => {
            showUploadModal.value = false;
            uploadFile.value = null;
        },
        onError: () => {
            uploadError.value = 'Upload failed';
        },
        onFinish: () => {
            uploading.value = false;
        }
    });
};

const removeUploadFile = () => {
    if (filePreview.value) {
        URL.revokeObjectURL(filePreview.value);
    }

    uploadFile.value = null;
    filePreview.value = null;
};

const openDocument = (url: string) => {
    window.open(url, '_blank');
};

</script>
