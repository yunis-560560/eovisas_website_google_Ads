<template>
  <Head>
    <title>All Universities - {{ AppName }}</title>
  </Head>

  <div class="flex items-center">
    <h1 class="text-2xl font-bold mb-4">All Universities</h1>
    <div class="ml-auto" v-if="canAddEdit">
      <Link :href="addEdit.url()">
        <Button label="Add New University" severity="contrast" />
      </Link>
    </div>
  </div>

  <DataTable
    :value="universities"
    :paginator="true"
    class="mt-5"
    :rows="10"
    :rows-per-page-options="[10, 25, 50]"
    responsive-layout="scroll"
    :filters="filters"
    filter-display="menu"
  >
  <template #header>
    <div class="flex justify-between">
      
      <!-- Clear Button -->
      <Button
        type="button"
        icon="pi pi-filter-slash"
        label="Clear"
        severity="secondary"
        @click="clearFilter()"
      />

      <!-- Search Input -->
      <IconField>
        <InputIcon>
          <i class="pi pi-search" />
        </InputIcon>
        <InputText
          v-model="filters['global'].value"
          placeholder="Search universities..."
        />
      </IconField>

    </div>
  </template>
    <Column header="S.No" style="width: 90px">
      <template #body="slotProps">
        {{ slotProps.index + 1 }}
      </template>
    </Column>

    <Column field="name" header="Name" sortable />
    <Column field="slug" header="Slug" sortable />
    <Column field="city" header="City" sortable />
    <!-- nested relation field works in PrimeVue -->
    <Column field="country.name" header="Country" sortable />

    <Column field="courses_count" header="Courses" sortable>
      <template #body="slotProps">
        {{ slotProps.data.courses_count ?? 0 }}
      </template>
    </Column>

    <Column header="Status" sortable>
      <template #body="slotProps">
        <span
          class="px-2 py-1 rounded text-xs"
          :class="slotProps.data.is_active ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'"
        >
          {{ slotProps.data.is_active ? 'Active' : 'Inactive' }}
        </span>
      </template>
    </Column>

    <Column header="Actions" v-if="canAddEdit" style="width: 180px">
      <template #body="slotProps">
        <Link :href="addEdit.url({ uuid: slotProps.data.uuid })" class="inline-block">
          <Button icon="pi pi-pencil" />
        </Link>
        <Button
          class="ml-2"
          severity="danger"
          v-if="canDelete"
          icon="pi pi-trash"
          @click="deleteUniversity(slotProps.data.uuid)"
        />
      </template>
    </Column>
  </DataTable>

  <ConfirmDialog />
</template>

<script setup lang="ts">
import { usePage, Head, Link, router } from '@inertiajs/vue3';
import AppLayout from '../../../Layouts/AppLayout.vue';
import { computed } from 'vue';
import addEdit from '../../../routes/admin/universities/createoredit';
import Delete from '../../../routes/admin/universities-delete';
import { useConfirm, useToast } from 'primevue';

import { reactive } from 'vue';

const filters = reactive({
  global: { value: '', matchMode: 'contains' }
});

function clearFilter() {
  filters.global.value = '';
}

const confirm = useConfirm();
const toast = useToast();

defineOptions({ layout: AppLayout });

const { props } = usePage<{
  appName: string;
  universities: any[];
  canAddEdit: boolean;
  canDelete: boolean;
}>();

const AppName = computed(() => props.appName);
const universities = computed<any[]>(() => (usePage().props.universities as any[]) ?? []);
const canAddEdit = computed(() => usePage().props.canAddEdit as boolean);
const canDelete = computed(() => usePage().props.canDelete as boolean);

const deleteUniversity = (uuid: string) => {
  confirm.require({
    message: 'Are you sure you want to delete this university?',
    header: 'Delete Confirmation',
    icon: 'pi pi-exclamation-triangle',
    acceptClass: 'p-button-danger',
    accept: () => {
      router.delete(Delete.url({ uuid }), {
        onSuccess: () => {
          router.reload({ only: ['universities'] });
          toast.add({ severity: 'success', summary: 'Deleted', detail: 'University deleted', life: 2500 });
        },
      });
    },
    reject: () => {
      toast.add({
        severity: 'info',
        summary: 'Cancelled',
        detail: 'You cancelled the delete operation',
        life: 2500,
      });
    },
  });
};
</script>
