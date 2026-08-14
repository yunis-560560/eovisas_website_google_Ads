<template>
    <Head>
        <title>All Checklists - {{ AppName }}</title>
    </Head>

    <div>
        <h1 class="text-2xl font-bold mb-4">All Checklists</h1>

        <!-- Bulk Delete Button -->
       
    </div>

    <!-- Table -->
    <DataTable
        :value="checklists"
        :paginator="true"
        class="mt-5"
        :rows="10"
        :rows-per-page-options="[10, 25, 50]"
        :filters="filters"
        filterDisplay="menu"
        :globalFilterFields="[
            'country.name',
            'name',
            'email',
            'phone'
        ]"
    >
        <template #header>
            <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-3">

                <Button
                    type="button"
                    icon="pi pi-filter-slash"
                    label="Clear"
                    outlined
                    @click="clearFilter"
                />

                <div class="ml-auto">
                    <IconField>
                        <InputIcon>
                            <i class="pi pi-search" />
                        </InputIcon>

                        <InputText
                            v-model="filters.global.value"
                            placeholder="Search checklists..."
                            class="w-full md:w-80"
                        />
                    </IconField>
                </div>

            </div>
        </template>
        <!-- Checkbox Column -->

        <!-- Index -->
        <Column header="S.No">
            <template #body="slotProps">
                {{ slotProps.index + 1 }}
            </template>
        </Column>

        <!-- Data Columns -->
        <Column field="country.name" header="Country" sortable />
        <Column field="name" header="Name" sortable />
        <Column field="email" header="Email" sortable />
        <Column field="phone" header="Phone No." />

        <!-- Actions -->
        <Column header="Actions">
            <template #body="slotProps">
                <Button
                    class="ml-2"
                    severity="danger"
                    v-if="canDelete"
                    icon="pi pi-trash"
                    @click="deletePost(slotProps.data.uuid)"
                />
            </template>
        </Column>
    </DataTable>

    <!-- Confirm Dialog -->
    <ConfirmDialog />
</template>

<script setup lang="ts">
import { usePage, Head, router } from '@inertiajs/vue3';
import AppLayout from '../../../Layouts/AppLayout.vue';
import { computed, reactive } from 'vue';
import InputText from 'primevue/inputtext';
import IconField from 'primevue/iconfield';
import InputIcon from 'primevue/inputicon';
import { FilterMatchMode } from '@primevue/core/api';
import { useConfirm, useToast } from 'primevue';
import checklistdelete from '../../../routes/admin/checklists-delete';
defineOptions({
    layout: AppLayout,
});

const confirm = useConfirm();
const toast = useToast();

const { props } = usePage<{
    appName: string;
    canDelete: boolean;
    checklists: any[];
}>();

const AppName = computed(() => props.appName);
const checklists = computed<any[]>(() => usePage().props.checklists as any[]);
const canDelete = computed(() => props.canDelete);

const filters = reactive({
    global: {
        value: null,
        matchMode: FilterMatchMode.CONTAINS
    }
});

const clearFilter = () => {
    filters.global.value = null;
};

const deletePost = (uuid: string) => {
    confirm.require({
        message: `Are you sure you want to delete this post?`,
        header: 'Delete Confirmation',
        icon: 'pi pi-exclamation-triangle',
        acceptClass: 'p-button-danger',
        accept: () => {
            router.delete(checklistdelete.url({ uuid: uuid }), {
                onSuccess: () => {
                    router.reload({ only: ['checklists'] });
                },
            });
        },
        reject: () => {
            toast.add({
                severity: 'info',
                summary: 'Cancelled',
                detail: 'You have cancelled the delete operation',
                life: 3000,
            });
        },
    });
};


</script>
