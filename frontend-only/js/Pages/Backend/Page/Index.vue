<template>

    <Head>
        <title>All Pages - {{ AppName }}</title>
    </Head>

    <div class="flex">
        <h1 class="text-2xl font-bold mb-4">All Pages</h1>
        <div class="ms-auto" v-if="canAddEdit">
            <Link :href="addEdit.url()" class="">
            <Button label="Add New Page" severity="contrast"/>
            </Link>
        </div>
    </div>

    <DataTable
        :value="pages"
        :paginator="true"
        class="mt-5"
        :rows="10"
        :rows-per-page-options="[10, 25, 50]"
        :filters="filters"
        filterDisplay="menu"
        :globalFilterFields="[
            'title',
            'slug',
            'meta_title'
        ]"
    >
        <template #header>
            <div class="flex items-center">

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
                            placeholder="Search pages..."
                            class="w-80"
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
        <Column field="title" header="Title" sortable />
        <Column field="slug" header="Slug" sortable />
        <Column field="meta_title" header="Meta Title" />
        <Column field="is_policy_page" header="Is Policy Page" >
            <template #body="slotProps">
                <span v-if="slotProps.data.is_policy_page" class="text-green-500">Yes</span>
                <span v-else class="text-red-500">No</span>
            </template>
        </Column>
        <Column header="Actions" v-if="canAddEdit">
            <template #body="slotProps">
                <Link :href="addEdit.url({ uuid: slotProps.data.uuid })">
                    <Button icon="pi pi-pencil" severity="contrast"/>
                </Link>
                <Button class="ml-2" severity="danger" v-if="canDelete" icon="pi pi-trash" @click="deletePost(slotProps.data.uuid)" />
            </template>
        </Column>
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
import addEdit from '../../../routes/admin/pages/createoredit';
import postdelete from '../../../routes/admin/pages/pagedelete';
import { useConfirm, useToast } from 'primevue';
import { router } from '@inertiajs/vue3';
const confirm = useConfirm();
const toast = useToast();
const { props } = usePage<{
    appName: string;
    users: any[];
    canAddEdit: boolean;
    canDelete: boolean;
    pages: any[];
}>();

defineOptions({
    layout: AppLayout,
});

const AppName = computed(() => props.appName);
const pages = computed<any[]>(() => usePage().props.pages as any[]);
const canAddEdit = computed(() => usePage().props.canAddEdit);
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

const deletePost = (postUUID: string) => {
    confirm.require({
        message: `Are you sure you want to delete this post?`,
        header: 'Delete Confirmation',
        icon: 'pi pi-exclamation-triangle',
        acceptClass: 'p-button-danger',
        accept: () => {
            router.delete(postdelete.url({ uuid: postUUID }), {
                onSuccess: () => {
                    router.reload({ only: ['pages'] });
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
