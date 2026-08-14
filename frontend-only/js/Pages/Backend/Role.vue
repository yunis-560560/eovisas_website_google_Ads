<template>

    <Head>
        <title>Role Management - {{ AppName }}</title>
    </Head>

    <div class="container mx-auto p-4 space-y-6">
        <div class="flex flex-col lg:flex-row gap-6">

            <!-- Role Form -->
            <div class="lg:w-1/3 w-full" v-if="canCreate">
                <Card>
                    <template #title>Role Form</template>
                    <template #content>
                        <div class="space-y-4">
                            <div class="field">
                                <label class="block mb-1 font-medium text-sm">Add Role</label>
                                <InputText v-model="form.name" placeholder="Enter Role Name" class="w-full" />
                                <!-- help text Name -->
                                <small class="text-gray-500">Please enter a unique role name.</small>
                                <div v-if="errors.name" class="text-red-500 text-sm mt-1">
                                    {{ errors.name }}
                                </div>
                            </div>

                            <div class="field" style="max-height: 300px; overflow-y: auto;">
                                <label class="block mb-2 font-medium text-sm">Permissions</label>
                                <div class="flex justify-between mb-2">
                                    <button
                                        class="px-2 text-sm py-1 bg-black text-white border border-black rounded mr-2 hover:bg-gray-800"
                                        @click="checkAll">Check All</button>
                                    <button
                                        class="px-2 text-sm py-1 bg-white text-black border border-black rounded hover:bg-gray-200"
                                        @click="uncheckAll">Uncheck All</button>
                                </div>
                                <div class="flex flex-col gap-2" >
                                    <div v-for="permission in allPermissions" :key="permission"
                                        class="flex items-center justify-between">
                                        <label :for="permission" class="text-sm capitalize cursor-pointer"
                                            @click="togglePermissionForCreate(permission, !form.permissions.includes(permission))">
                                            {{ transformText(permission) }}
                                        </label>
                                        <ToggleSwitch  :model-value="form.permissions.includes(permission)"
                                            @update:model-value="(value) => togglePermissionForCreate(permission, value)" />
                                    </div>
                                    <div v-if="errors.permissions" class="text-red-500 text-sm mt-1">
                                        {{ errors.permissions }}
                                    </div>
                                </div>
                            </div>

                            <Button label="Save Role" @click="submit" :disabled="form.processing" class="w-full" />
                        </div>
                    </template>
                </Card>
            </div>

            <!-- Roles Table -->
            <div class="w-full" :class="{ 'lg:w-2/3': !canCreate }">
                <Card>
                    <template #title>Roles List</template>
                    <template #content>
                        <DataTable :value="roles" responsiveLayout="scroll">
                            <Column field="name" header="Name" />
                            <Column header="Permissions">
                                <template #body="{ data }">
                                    <div class="flex flex-wrap gap-1">
                                        <Tag v-for="(perm, index) in data.permissions.slice(0, 3)" :key="perm"
                                            :value="transformText(perm)" class="bg-blue-100 text-blue-800"
                                            style="font-size: 8px;" />
                                        <span v-if="data.permissions.length > 3" class="text-sm text-gray-500">
                                            + {{ data.permissions.length - 3 }} more
                                        </span>
                                    </div>
                                </template>
                            </Column>
                            <Column header="Actions" v-if="canEdit || canDelete">
                                <template #body="{ data }" >
                                    <div class="flex gap-2">
                                        <Button icon="pi pi-pencil"  v-if="canEdit"
                                            @click="editRole(data)" />
                                        <Button icon="pi pi-trash" @click="confirmDelete(data)" v-if="canDelete"
                                            severity='danger'/>
                                    </div>
                                </template>
                            </Column>
                        </DataTable>
                    </template>
                </Card>
            </div>
        </div>
    </div>
    <Dialog v-model:visible="showEditModal" modal header="Edit Role" :style="{ maxWidth: '30rem', width: '100%' }">
        <div class="space-y-4">
            <div class="field">
                <label class="block mb-1 font-medium text-sm">Role Name</label>
                <InputText v-model="updateForm.name" class="w-full" />
                <small class="text-gray-500">Update the role name</small>
                <div v-if="updateErrors.name" class="text-red-500 text-sm mt-1">
                    {{ updateErrors.name }}
                </div>
            </div>

            <div class="field">
                <label class="block mb-2 font-medium text-sm">Permissions</label>
                <div class="flex flex-col gap-2">
                    <div v-for="permission in allPermissions" :key="permission"
                        class="flex items-center justify-between">
                        <label :for="permission" class="text-sm capitalize cursor-pointer"
                            @click="togglePermissionForUpdate(permission, !updateForm.permissions.includes(permission))">
                            {{ transformText(permission) }}
                        </label>
                        <ToggleSwitch :model-value="updateForm.permissions.includes(permission)"
                            @update:model-value="(value) => togglePermissionForUpdate(permission, value)" />
                    </div>
                </div>
            </div>

            <div class="flex justify-end gap-2 pt-4">
                <Button label="Cancel" class="p-button-outlined" @click="showEditModal = false" />
                <Button label="Update" class="p-button-primary" @click="updateRole" :disabled="updateForm.processing" />
            </div>
        </div>
    </Dialog>
    <ConfirmDialog />
</template>

<script setup lang="ts">
import { Head, usePage, router, useForm } from '@inertiajs/vue3';
import { computed, ref } from 'vue';
import AppLayout from '@/Layouts/AppLayout.vue';
import roleIndex from '../../routes/admin/role-index'
import roleDelete from '../../routes/admin/role-delete'
import { useConfirm } from 'primevue';

// Page Props
const { props } = usePage();
const AppName = computed(() => props.appName);

// Permissions & Roles - Should come from Laravel props
const allPermissions = computed(() => Array.isArray(props.permissions) ? props.permissions : []);
const roles = computed(() => usePage().props.roles as any[]);

// Role Form
const form = useForm<{
    name: string;
    'role-id': number | null;
    permissions: string[];
}>({
    name: '',
    'role-id': null,
    permissions: [],
});

// Submit Role Form
const submit = () => {
    form.post(
        roleIndex.url(),
        {
            onSuccess: () => {
                form.reset();
                router.reload({ only: ['roles'] });
            },
        }
    );
};
defineOptions({ layout: AppLayout });
const transformText = (text: string) => {
    // replace - with space and capitalize
    return text.replace(/-/g, ' ').replace(/\b\w/g, (char) => char.toUpperCase());
};
const checkAll = () => {
    form.permissions = [...allPermissions.value];
};
const uncheckAll = () => {
    form.permissions = [];
};
// For Create Role
const togglePermissionForCreate = (permission: string, value: boolean) => {
    if (value && !form.permissions.includes(permission)) {
        form.permissions.push(permission);
    } else if (!value) {
        form.permissions = form.permissions.filter((perm) => perm !== permission);
    }
};

// For Update Role
const togglePermissionForUpdate = (permission: string, value: boolean) => {
    if (value && !updateForm.permissions.includes(permission)) {
        updateForm.permissions.push(permission);
    } else if (!value) {
        updateForm.permissions = updateForm.permissions.filter((perm) => perm !== permission);
    }
};


const errors = computed(() => form.errors);

const showEditModal = ref(false);
const selectedRole = ref<any>(null);

// PrimeVue confirm
const confirm = useConfirm();


// Show Edit Modal
const editRole = (role: any) => {
    selectedRole.value = role;
    updateForm.name = role.name;
    updateForm.permissions = role.permissions;
    updateForm['role-id'] = role.id;
    // Open the modal
    showEditModal.value = true;
};
const updateForm = useForm<{
    name: string;
    permissions: string[];
    'role-id': number | null;
}>({
    name: '',
    permissions: [],
    'role-id': null,
});

const updateErrors = computed(() => updateForm.errors);

// Save Edited Role
const updateRole = () => {
    console.log('Update Role', updateForm);
    updateForm.post(
        roleIndex.url(),
        {
            onSuccess: () => {
                showEditModal.value = false;
                router.reload({ only: ['roles'] });
            },
        }
    );
};

// Confirm Delete
const confirmDelete = (role: any) => {
    confirm.require({
        message: `Are you sure you want to delete role "${role.name}"?`,
        header: 'Confirm Delete',
        icon: 'pi pi-exclamation-triangle',
        acceptClass: 'p-button-danger',
        accept: () => {
            router.delete(roleDelete.url(role.id), {
                onSuccess: () => {
                    router.reload({ only: ['roles'] });
                },
            });
        },
    });
};
const canCreate = computed(() => props.canCreate as boolean);
const canEdit = computed(() => props.canEdit as boolean);
const canDelete = computed(() => props.canDelete as boolean);
</script>
