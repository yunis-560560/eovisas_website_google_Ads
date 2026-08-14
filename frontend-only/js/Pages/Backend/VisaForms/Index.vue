<template>
    <Head title="Visa Forms" />

    <div class="px-6 py-6 pt-6">

        <div class="flex justify-between items-center mb-6">
            <div>
                <h1 class="text-2xl font-bold">
                    Visa Leads
                </h1>

                <p class="text-gray-500">
                    Manage customer visa applications and follow-ups
                </p>
            </div>

            <Link
                href="/admin/visa-forms/create"
                class="bg-black text-white px-4 py-2 rounded-lg"
            >
                + Add Lead
            </Link>
        </div>

        <div class="bg-white rounded-xl shadow overflow-hidden">

            <DataTable
                :value="forms.data"
                :paginator="true"
                :rows="50"
                :filters="filters"
                :globalFilterFields="[
                    'lead_source',
                    'customer_name',
                    'email',
                    'mobile_number',
                    'visa_type',
                    'visa_status',
                    'payment_status',
                    'next_followup_date',
                    'created_by',
                    'handled_by',
                ]"
                filterDisplay="menu"
                responsiveLayout="scroll"
            >
                <template #header>
                    <div class="flex justify-between">
                        <Button
                            type="button"
                            icon="pi pi-filter-slash"
                            label="Clear"
                            outlined
                            @click="clearFilter"
                        />

                        <IconField>
                            <InputIcon>
                                <i class="pi pi-search" />
                            </InputIcon>

                            <InputText
                                v-model="filters.global.value"
                                placeholder="Search Visa Leads"
                            />
                        </IconField>
                    </div>
                </template>

                <Column header="#">
                    <template #body="slotProps">
                        {{ ((forms.current_page - 1) * forms.per_page) + slotProps.index + 1 }}
                    </template>
                </Column>

                <Column field="lead_source" header="Source" sortable />

                <Column header="Customer">
                    <template #body="slotProps">
                        <div class="font-medium">
                            {{ slotProps.data.customer_name }}
                        </div>

                        <div class="text-xs text-gray-500">
                            {{ slotProps.data.email }}
                        </div>
                    </template>
                </Column>

                <Column field="mobile_number" header="Mobile" sortable />

                <Column header="Country">
                    <template #body="slotProps">
                        {{ slotProps.data.country?.name || '-' }}
                    </template>
                </Column>

                <Column field="visa_type" header="Visa Type" sortable />

                <Column header="Visa Status">
                    <template #body="slotProps">
                        <Tag
                            :value="slotProps.data.visa_status || 'N/A'"
                            severity="info"
                        />
                        <div class="text-xs text-gray-500">
                            {{ slotProps.data.tracking_id }}
                        </div>
                    </template>
                </Column>

                <Column field="payment_status" header="Payment" sortable />

                <Column header="Follow Up">
                    <template #body="slotProps">
                        {{ slotProps.data.next_followup_date
                            ? formatDate(slotProps.data.next_followup_date)
                            : '-' }}
                    </template>
                </Column>

                <Column header="Management">
                    <template #body="slotProps">
                        <div class="font-medium">
                            Created by: {{ slotProps.data.created_by.name }}
                        </div>

                        <div class="text-xs text-gray-500">
                            Handled by: {{ slotProps.data.handled_by.name }}
                        </div>
                    </template>
                </Column>

                <Column header="Actions" style="min-width:180px">
                    <template #body="slotProps">

                        <div class="flex gap-2">

                            <Link
                                :href="`/admin/visa-forms/${slotProps.data.id}/edit`"
                            >
                                <Button
                                    label="Edit"
                                    icon="pi pi-pencil"
                                    severity="info"
                                    size="small"
                                />
                            </Link>

                            <Button
                                label="Delete"
                                icon="pi pi-trash"
                                severity="danger"
                                size="small"
                                @click="deleteForm(slotProps.data.id)"
                            />

                        </div>

                    </template>
                </Column>
            </DataTable>
        </div>

    </div>
</template>

<script setup lang="ts">
import { Head, Link, router } from '@inertiajs/vue3'
import FrontLayout from '../../../Layouts/FrontLayout.vue'

import DataTable from 'primevue/datatable'
import Column from 'primevue/column'
import InputText from 'primevue/inputtext'
import IconField from 'primevue/iconfield'
import InputIcon from 'primevue/inputicon'
import { reactive } from 'vue'
import Tag from 'primevue/tag'
import Button from 'primevue/button'

defineOptions({
    layout: FrontLayout
});

const filters = reactive({
    global: {
        value: '',
        matchMode: 'contains'
    }
})

function clearFilter() {
    filters.global.value = ''
}

interface VisaForm {
    id: number
    lead_source: string
    customer_name: string
    mobile_number: string
    email: string | null

    created_by: {
        id: number
        name: string
    } | null
    handled_by: {
        id: number
        name: string
    } | null
    country: {
        id: number
        name: string
    } | null
    visa_type: string | null

    visa_status: string | null

    payment_status: string | null

    next_followup_date: string | null

    created_at: string
}

interface PaginatedForms {
    data: VisaForm[]
    current_page: number
    per_page: number
}

const props = defineProps<{
    forms: PaginatedForms
}>()

const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString()
}

const deleteForm = (id: number) => {
    if (!confirm('Are you sure you want to delete this form?')) {
        return
    }

    router.delete(`/admin/visa-forms/${id}`)
}
</script>
