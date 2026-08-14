<template>

    <Head>
        <title>All Requirements - {{ AppName }}</title>
    </Head>

    <div class="flex">
        <h1 class="text-2xl font-bold mb-4">All Requirements</h1>
        <div class="ms-auto" v-if="canAddEdit">
            <Button label="Add New Requirement" severity="contrast" @click="addeditreq = true" />
        </div>
    </div>
    <Dialog v-model:visible="addeditreq" maximizable modal header="Add University Requirement"
        :style="{ width: '50rem' }" :breakpoints="{ '1199px': '75vw', '575px': '90vw' }">
        <template #header>
            <span class="text-2xl font-bold">Add University Requirement</span>
        </template>
        <div class="grid grid-cols-1 gap-4">
            <div class="col-span-1">
                <label for="newName" class="block text-sm font-semibold mb-2">Requirement Name</label>
                <InputText id="newName" v-model="form.name" class="w-full" placeholder="Enter requirement name" />
                <span v-if="errors.name" class="text-red-500 text-sm">{{ errors.name }}</span>
            </div>
            <div class="col-span-1">
                <label for="minScore" class="block text-sm font-semibold mb-2">Min Score</label>
                <InputText id="minScore" v-model="form.minscore" class="w-full" placeholder="Enter minimum score" />
                <span v-if="errors.minscore" class="text-red-500 text-sm">{{ errors.minscore }}</span>
            </div>
            <div class="col-span-1">
                <label for="maxScore" class="block text-sm font-semibold mb-2">Max Score</label>
                <InputText id="maxScore" v-model="form.maxscore" class="w-full" placeholder="Enter maximum score" />
                <span v-if="errors.maxscore" class="text-red-500 text-sm">{{ errors.maxscore }}</span>
            </div>
        </div>
        <div class="flex justify-end mt-4">
            <Button label="Save" icon="pi pi-save" severity="primary" @click="Save()" />
            <Button label="Cancel" icon="pi pi-times" severity="danger" class="ml-2" @click="addeditreq = false" />
        </div>
    </Dialog>
    <DataTable
        :value="requirements"
        :paginator="true"
        emptyMessage="No records found."
        class="mt-5"
        :rows="10"
        :rows-per-page-options="[10, 25, 50]"
        :filters="filters"
        filterDisplay="menu"
        :globalFilterFields="[
            'name',
            'min_score',
            'max_score'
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
                            placeholder="Search requirements..."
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
        <Column field="min_score" header="Min Score" sortable />
        <Column field="max_score" header="Max Score" sortable />
        <Column header="Actions" v-if="canAddEdit" style="width:20%">
            <template #body="slotProps">
                <Button icon="pi pi-pencil" @click="updateRequirement(slotProps.data.id)" />
                <Button class="ml-2" severity="danger" v-if="canDelete" icon="pi pi-trash"
                    @click="deleteRequirement(slotProps.data.id)" />
            </template>
        </Column>
        <template #empty>
            <h2 class="text-center text-gray-500">No records found</h2>
        </template>
    </DataTable>
    <ConfirmDialog />
</template>
<script setup lang="ts">
import { usePage, Head, Link } from '@inertiajs/vue3';
import AppLayout from '../../../Layouts/AppLayout.vue';
import { computed, ref, reactive } from 'vue';
import InputText from 'primevue/inputtext';
import IconField from 'primevue/iconfield';
import InputIcon from 'primevue/inputicon';
import { FilterMatchMode } from '@primevue/core/api';
import storeorupdate from '../../../routes/admin/requirements/storeorupdate';
import deleteRoute from '../../../routes/admin/requirements-delete';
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
    requirements: any[];
}>();

defineOptions({
    layout: AppLayout,
});

const AppName = computed(() => props.appName);
const requirements = computed<any[]>(() => usePage().props.requirements as any[]);
const canAddEdit = computed(() => usePage().props.canAddEdit);
const canDelete = computed(() => props.canDelete);
const errors = computed(() => usePage().props.errors as any);
const addeditreq = ref(false);
const filters = reactive({
    global: {
        value: null,
        matchMode: FilterMatchMode.CONTAINS
    }
});

const clearFilter = () => {
    filters.global.value = null;
};
interface form {
    name: string;
    minscore: string;
    maxscore: string;
}
const id = ref<string | number>(0);
const form = useForm({
    name: '',
    minscore: '',
    maxscore: '',
});
const Save = () => {
    form.post(storeorupdate.url(id.value), {
        onSuccess: () => {
            addeditreq.value = false;
            id.value = '0';
            form.reset();
            toast.add({
                severity: 'success',
                summary: 'Success',
                detail: 'Requirement saved successfully.',
                life: 3000,
            });
            router.reload({ only: ['requirements'] });
        },
        onError: () => {
            toast.add({
                severity: 'error',
                summary: 'Error',
                detail: 'Please fill all required fields correctly.',
                life: 3000,
            });
        },
    });
};
const updateRequirement = (requirementId: string) => {
    id.value = requirementId;
    addeditreq.value = true;
    const req = requirements.value.find((r: any) => r.id === requirementId);
    if (req) {
        form.name = req.name;
        form.minscore = req.min_score;
        form.maxscore = req.max_score;
    } else {
        form.name = '';
        form.minscore = '';
        form.maxscore = '';
    }
};

const deleteRequirement = (id: string) => {
    confirm.require({
        message: `Are you sure you want to delete this requirement?`,
        header: 'Delete Confirmation',
        icon: 'pi pi-exclamation-triangle',
        acceptClass: 'p-button-danger',
        accept: () => {
            router.delete(deleteRoute.url({ id: id }), {
                onSuccess: () => {
                    router.reload({ only: ['requirements'] });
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
