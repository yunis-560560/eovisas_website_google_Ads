<template>
    <Head>
        <title>All Subcribers - {{ AppName }}</title>
    </Head>
    <div class="container mx-auto">
        <div class="flex">
            <h1 class="text-2xl font-bold mb-4">All Subcribers</h1>
        </div>
        <DataTable
            :value="subcribers"
            :paginator="true"
            class="mt-5"
            :rows="10"
            :rows-per-page-options="[10, 25, 50]"
            :filters="filters"
            filterDisplay="menu"
            :globalFilterFields="[
                'id',
                'email',
                'is_verified'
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
                                placeholder="Search subscribers..."
                                class="w-full md:w-80"
                            />
                        </IconField>
                    </div>

                </div>
            </template>
            <Column field="id" header="ID" sortable></Column>
            <Column field="email" header="Email" sortable></Column>
            <Column field="is_verified" header="Verified" sortable>
                <template #body="slotProps">
                    <Badge :value="slotProps.data.is_verified ? 'Verified' : 'Not Verified'"
                           :severity="slotProps.data.is_verified ? 'success' : 'danger'" />
                </template>
            </Column>
        </DataTable>
    </div>
</template>
<script setup lang="ts">
import AppLayout from '@/Layouts/AppLayout.vue';
import { Head,usePage} from '@inertiajs/vue3';


import { computed, reactive } from 'vue';
import InputText from 'primevue/inputtext';
import IconField from 'primevue/iconfield';
import InputIcon from 'primevue/inputicon';
import { FilterMatchMode } from '@primevue/core/api';
const { props } = usePage();
const AppName = computed(() => props.appName);
defineProps<{
  appName: string;
  subscribers: Array<any>;
}>();
defineOptions({
    layout: AppLayout,
})
const subcribers = computed(() => props.subscribers as any[]);
const filters = reactive({
    global: {
        value: null,
        matchMode: FilterMatchMode.CONTAINS
    }
});

const clearFilter = () => {
    filters.global.value = null;
};
</script>
