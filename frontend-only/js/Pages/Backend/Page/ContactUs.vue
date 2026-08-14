<template>

    <Head>
        <title>All Contact Us - {{ AppName }}</title>
    </Head>

    <div class="flex">
        <h1 class="text-2xl font-bold mb-4">All Contact Us</h1>
        
    </div>
    <DataTable
        :value="data"
        :paginator="true"
        class="mt-5"
        :rows="10"
        :rows-per-page-options="[10, 25, 50]"
        :filters="filters"
        filterDisplay="menu"
        :globalFilterFields="[
            'name',
            'email',
            'message'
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
                            placeholder="Search contacts..."
                            class="w-full md:w-80"
                        />
                    </IconField>
                </div>

            </div>
        </template>
        <Column header="S.No">
            <template #body="slotProps">
                {{ slotProps.index + 1 }}
            </template>
        </Column>
        <Column field="name" header="Name" sortable />
        <Column field="email" header="Email" sortable />
        <Column field="message" header="Message" />
    </DataTable>
    <ConfirmDialog />
</template>
<script setup lang="ts">
import { usePage, Head, Link } from '@inertiajs/vue3';
import AppLayout from '../../../Layouts/AppLayout.vue';
import { computed, reactive } from 'vue';
import InputText from 'primevue/inputtext';
import IconField from 'primevue/iconfield';
import InputIcon from 'primevue/inputicon';
import { FilterMatchMode } from '@primevue/core/api';
import { useConfirm, useToast } from 'primevue';
import { router } from '@inertiajs/vue3';
// const confirm = useConfirm();
// const toast = useToast();
const { props } = usePage<{
    appName: string;
    data: any[];
}>();

defineOptions({
    layout: AppLayout,
});

const AppName = computed(() => props.appName);
const data = computed<any[]>(() => usePage().props.data as any[]);

const filters = reactive({
    global: {
        value: null,
        matchMode: FilterMatchMode.CONTAINS
    }
});

const clearFilter = () => {
    filters.global.value = null;
};

// const deletePost = (postUUID: string) => {
//     confirm.require({
//         message: `Are you sure you want to delete this post?`,
//         header: 'Delete Confirmation',
//         icon: 'pi pi-exclamation-triangle',
//         acceptClass: 'p-button-danger',
//         accept: () => {
//             router.delete(postdelete.url({ uuid: postUUID }), {
//                 onSuccess: () => {
//                     router.reload({ only: ['pages'] });
//                 },
//             });
//         },
//         reject: () => {
//             toast.add({
//                 severity: 'info',
//                 summary: 'Cancelled',
//                 detail: 'You have cancelled the delete operation',
//                 life: 3000,
//             });
//         },
//     });
// };
</script>
