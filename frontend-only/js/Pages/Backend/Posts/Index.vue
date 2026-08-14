<template>

    <Head>
        <title>All Posts - {{ AppName }}</title>
    </Head>

    <div class="flex">
        <h1 class="text-2xl font-bold mb-4">All Posts</h1>
        <div class="ms-auto" v-if="canAddEdit">
            <Link :href="addEdit.url()" class="">
            <Button label="Add New Post" severity="contrast"/>
            </Link>
        </div>
    </div>

    <DataTable
        :value="posts"
        :paginator="true"
        class="mt-5"
        :rows="10"
        :rows-per-page-options="[10, 25, 50]"
        :filters="filters"
        filterDisplay="menu"
        :globalFilterFields="[
            'title',
            'slug'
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
                            placeholder="Search posts..."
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
        <Column field="title" header="Title" sortable />
        <Column field="slug" header="Slug" sortable />
        <Column header="Actions" v-if="canAddEdit" style="width:20%">
            <template #body="slotProps">
                <Link :href="addEdit.url({ uuid: slotProps.data.uuid })" class="btn btn-primary">
                    <Button  icon="pi pi-pencil" />
                </Link>
                <Button  class="ml-2" severity="danger" v-if="canDelete" icon="pi pi-trash" @click="deletePost(slotProps.data.uuid)" />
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
import addEdit from '../../../routes/admin/posts/createoredit';
import postdelete from '../../../routes/admin/posts/postdelete';
import { useForm } from '@inertiajs/vue3';
import { useConfirm, useToast } from 'primevue';
import { router } from '@inertiajs/vue3';
const confirm = useConfirm();
const toast = useToast();
const { props } = usePage<{
    appName: string;
    users: any[];
    canAddEdit: boolean;
    canDelete: boolean;
    posts: any[];
}>();

defineOptions({
    layout: AppLayout,
});

const AppName = computed(() => props.appName);
const posts = computed<any[]>(() => usePage().props.posts as any[]);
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
                    router.reload({ only: ['posts'] });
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
