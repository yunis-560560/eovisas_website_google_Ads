<template>

    <Head>
        <title>Student Application Management</title>
        <meta name="description" content="Manage student visa applications efficiently." />
    </Head>

    <div class="flex justify-between items-center mb-4">
        <h3 class="text-xl font-semibold">Student Applications</h3>

        <div class="flex items-center gap-2">
            <InputText
                v-model="search"
                @keyup.enter="applySearch"
                placeholder="Search by name, email, token..."
                class="w-64"
            />
            <Select v-model="status" :options="statusOptions" optionLabel="label" optionValue="value"
                    @change="updateUrl" class="w-48" placeholder="Select Status" />
            <Button label="Search" icon="pi pi-search" @click="applySearch" />
        </div>
    </div>

    <DataTable 
        :value="applications.data"
        paginator
        :rows="applications.per_page"
        :totalRecords="applications.total"
        :first="(applications.current_page - 1) * applications.per_page"
        lazy
        @page="onPageChange">
        <Column field="application_token" header="Token" />
        <Column header="Applicant">
            <template #body="{ data }">
                <div class="flex flex-col text-xs">
                    <span class="font-semibold">{{ data?.user?.name }}</span>
                    <span>{{ data?.user?.email }}</span>
                    <span>{{ data?.user?.phone }}</span>
                </div>
            </template>
        </Column>
        <Column field="visa_type" header="Course/University/Country">
            <template #body="{ data }">
                <div class="flex flex-col items-start gap-0.5 ">
                    <span class="font-semibold text-sm">{{ data?.course?.university?.country?.name }}</span>
                    <span class="text-xs">{{ data?.course?.university?.name }}</span>
                    <span class="text-xs">{{ data?.course?.name }}</span>
                </div>
            </template>
        </Column>
        <Column field="status" header="Status">
            <template #body="{ data }">
            <span
                class="text-xs font-semibold capitalize px-2 py-1 rounded"
                :class="{
                'bg-yellow-100 text-yellow-800': data?.status === 'pending',
                'bg-green-100 text-green-800': data?.status === 'approved' || data?.status === 'completed',
                'bg-red-100 text-red-800': data?.status === 'rejected'
                }"
            >
                {{ data?.status }}
            </span>
            </template>
        </Column>
        <Column field="actions" header="Actions">
                <template #body="{ data }">
                    <Link :href="viewRoute.url({ uuid: data.uuid })" class="text-blue-600 hover:underline"
                        title="View Application Details">
                    <Button icon="pi pi-eye" size="small" />
                    </Link>
                </template>
            </Column>
    </DataTable>

</template>

<script setup lang="ts">
import { usePage, Head, Link } from '@inertiajs/vue3';
import AppLayout from '../../../../Layouts/AppLayout.vue';
import { computed } from 'vue';
import viewRoute from '../../../../routes/admin/student-applications/view'
import { useToast } from 'primevue';
const toast = useToast();

import { router } from '@inertiajs/vue3';
import { ref } from 'vue';
import indexRoute from '../../../../routes/admin/student-applications'; // adjust if needed

const search = ref<string>(
    new URLSearchParams(window.location.search).get('search') || ''
);

const status = ref<string>(new URLSearchParams(window.location.search).get('status') || 'all');

const statusOptions = [
    { label: 'All', value: 'all' },
    { label: 'Pending', value: 'pending' },
    { label: 'Approved', value: 'approved' },
    { label: 'Rejected', value: 'rejected' },
    { label: 'Completed', value: 'completed' }
];
const applySearch = () => {
    router.get(indexRoute.url(), {
        search: search.value,
        status: status.value, // ✅ ADD THIS
        page: 1
    }, {
        preserveState: true,
        preserveScroll: true
    });
};

const updateUrl = () => {
    // Show please wait message
    toast.add({ severity: 'info', summary: 'Updating', detail: 'Please wait while we update the application list.', life: 2000, group: 'br' });
    router.get(indexRoute.url(), {
        search: search.value,
        status: status.value,
        page: 1, // reset to page 1 on new search/filter
    }, {
        preserveState: true,
        preserveScroll: true,
    });
};

const onPageChange = (event: any) => {
    const newPage = event.first / applications.value.per_page + 1;

    router.get(indexRoute.url(), {
        search: search.value,
        page: newPage
    }, {
        preserveState: true,
        preserveScroll: true
    });
};


const applications = computed(() => {
    return usePage().props.applications as any;
});

defineOptions({
    layout: AppLayout
});
</script>
