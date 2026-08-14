<template>

    <Head>
        <title>All  {{ usertype.charAt(0).toUpperCase() + usertype.slice(1) }} - {{ AppName }}</title>
    </Head>
    <div class="container mx-auto">
        <div class="flex">
            <h1 class="text-2xl font-bold mb-4">All {{ usertype.charAt(0).toUpperCase() + usertype.slice(1) }}</h1>
            <div class="ms-auto" v-if="canCreate && usertype === 'staff'">
                <Link :href="createoredit.url({ usertype: usertype })">
                <Button :label="`Create ${usertype.charAt(0).toUpperCase() + usertype.slice(1)}`" severity="contrast" />
                </Link>
            </div>
        </div>

        <ConfirmDialog />

        <DataTable
            :value="users"
            :paginator="true"
            class="mt-5"
            :rows="10"
            :rows-per-page-options="[10, 25, 50]"
            :filters="filters"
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
                            placeholder="Search Users"
                        />
                    </IconField>
                </div>
            </template>
            <Column header="S.No">
                <template #body="slotProps">
                    {{ slotProps.index + 1 }}
                </template>
            </Column>
            <Column field="name" header="Name" sortable />
            <Column field="email" header="Email" sortable />
            <Column field="phone" header="Phone No." sortable />
            <Column field="app_role" header="Role" sortable v-if="usertype === 'staff'"/>
            <Column header="Status">
                <template #body="slotProps">
                    <Tag
                        v-if="slotProps.data.deleted_at"
                        value="Deleted"
                        severity="danger"
                    />

                    <Tag
                        v-else
                        value="Active"
                        severity="success"
                    />
                </template>
            </Column>
            <Column header="Actions" v-if="canEdit || canDelete">
                <template #body="slotProps">

                    <Link
                        v-if="!slotProps.data.deleted_at && canEdit"
                        :href="createoredit.url({
                            uuid: slotProps.data.uuid,
                            usertype: usertype || 'staff'
                        })"
                    >
                        <Button icon="pi pi-pencil" />
                    </Link>

                    <Button
                        v-if="!slotProps.data.deleted_at && canDelete"
                        class="ml-2"
                        severity="danger"
                        icon="pi pi-trash"
                        @click="confirmDelete(slotProps.data.uuid)"
                    />

                    <Button
                        v-if="slotProps.data.deleted_at"
                        class="ml-2"
                        severity="success"
                        icon="pi pi-refresh"
                        @click="confirmRestore(slotProps.data.uuid)"
                    />
                </template>
            </Column>
        </DataTable>
    </div>
</template>

<script setup lang="ts">
import AppLayout from '@/Layouts/AppLayout.vue';
import { Head, usePage, Link, router } from '@inertiajs/vue3';
import createoredit from '../../../routes/admin/users/createoredit';
import deleteURL from '../../../routes/admin/users/delete';
import { restoreMethod } from '../../../routes/admin/users/restore';
import { computed } from 'vue';
import { ConfirmDialog, useConfirm } from 'primevue';
import InputText from 'primevue/inputtext';
import IconField from 'primevue/iconfield';
import InputIcon from 'primevue/inputicon';
import { reactive } from 'vue';
import Tag from 'primevue/tag'

const confirm = useConfirm();
const { props } = usePage();
const AppName = computed(() => props.appName);
const users = computed<any[]>(() => props.staffs as any[]);
const canCreate = computed(() => props.canCreate as boolean);
const canEdit = computed(() => props.canEdit as boolean);
const usertype = computed(() => props.usertype as string);
const canDelete = computed(() => props.canDelete as boolean);

const confirmDelete = (uuid: string) => {
    confirm.require({
        message: 'Are you sure you want to delete this user?',
        header: 'Delete Confirmation',
        icon: 'pi pi-exclamation-triangle',
        accept: () => {
            router.delete(deleteURL.deleteMethod.url({
                usertype: usertype.value,
                uuid
            }), {
                preserveState: false,
                preserveScroll: true
            });
        },
    });
};

defineOptions({
    layout: AppLayout,
});

const filters = reactive({
    global: {
        value: '',
        matchMode: 'contains'
    }
});

function clearFilter() {
    filters.global.value = '';
}

const confirmRestore = (uuid: string) => {
    confirm.require({
        message: 'Are you sure you want to restore this user?',
        header: 'Restore User',
        icon: 'pi pi-refresh',

        accept: () => {
            router.post(
                restoreMethod.url({
                    usertype: usertype.value,
                    uuid
                }),
                {},
                {
                    preserveState: false,
                    preserveScroll: true
                }
            );
        }
    })
}

</script>
