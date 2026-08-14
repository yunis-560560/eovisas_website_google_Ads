<template>

    <Head>
        <title>Form Builder - {{ AppName }}</title>
    </Head>
    <div class="p-6 space-y-6 max-w-7xl mx-auto">
        <!-- Top Bar -->
        <div class="flex justify-between items-center">
            <h2 class="text-2xl font-bold text-gray-800">Form Builder</h2>
            <Button label="Add Section" icon="pi pi-plus" class="p-button-primary"
                @click="showAddSectionModal = true" />
        </div>
        <!-- Section List -->
        <SectionList :sections="sections" @add-field="openFieldModal" @move-up="moveSectionUp"
            @delete-field="deleteField" @edit-field="editFieldModal" @move-down="moveSectionDown"
            @delete="deleteSection" />
        <!-- No Section Added -->
        <div v-if="sections.length === 0" class="text-gray-500 text-center">No sections added yet. Please add a section
            to get started.</div>
        <!-- Save Form -->
        <div class="flex justify-end">
            <Button label="Save Form" icon="pi pi-save" class="p-button-success" @click="saveForm" />
        </div>

        <!-- Modals -->
        <AddSectionModal v-model:visible="showAddSectionModal" @add="addSection" />
        <AddFieldModal v-model:visible="showFieldModal" :field-types="fieldTypes"
            :field="selectedFieldIndex !== null ? newField : undefined" @add="addField" />
    </div>
    <ConfirmDialog />
</template>
<script setup lang="ts">
import AppLayout from '@/Layouts/AppLayout.vue';
import { Head, useForm, usePage } from '@inertiajs/vue3';
import { ref } from 'vue';
import { computed } from 'vue';
import SectionList from './Sections/SectionList.vue';
import AddFieldModal from './Sections/AddFieldModal.vue';
import AddSectionModal from './Sections/AddSectionModal.vue';
import formStore from '../../../routes/admin/form-builder/store'
import { useConfirm, useToast } from 'primevue';
import { watch } from 'vue';
const toast = useToast();
const confirm = useConfirm();
const { props } = usePage();
const AppName = computed(() => props.appName);
const builder = computed(() => props.builder as {
    form_data: Section[],
    visa_type: string,
    country_id: string
});
defineOptions({
    layout: AppLayout,
});

type Field = {
    type: string
    label: string
    placeholder: string
    required: boolean
    options?: string[]
    accept?: string // For file input types
    [key: string]: any // Allow additional properties
}

type Column = {
    fields: Field[],
    [key: string]: any
}

type Section = {
    id: number
    heading: string
    layout: number
    columns: Column[]
}
const sections = ref<Section[]>(builder.value?.form_data || []);
const form = useForm({
    sections: sections.value,
});

const saveForm = () => {
    if (sections.value.length === 0) {
        toast.add({
            severity: 'warn',
            summary: 'No Sections',
            detail: 'Please add at least one section before saving.',
            group: "br",
            life: 3000,
        })
        return;
    }
    const json = JSON.stringify(sections.value, null, 2)
    form.sections = sections.value;

    form.post(formStore.url(
        {
            visa_type: builder.value?.visa_type || '',
            country_id: builder.value?.country_id || '',
        }
    ))
}
watch(() => form.errors, (newErrors) => {
    for (const key in newErrors) {
        toast.add({
            severity: 'error',
            summary: 'Validation Error',
            detail: (newErrors as Record<string, string>)[key],
            group: "br",
            life: 3000,
        });
    }
}, { immediate: true });

const showAddSectionModal = ref(false)
const showFieldModal = ref(false)

const fieldTypes = ['firstName', 'lastName', 'gender', 'passportNumber', 'nationality', 'passportExpiry', 'text', 'email', 'phone', 'country', 'select', 'dob', 'radio', 'checkbox', 'file', 'textarea', 'date', 'time', 'datetime','multipleCountry'];
const newField = ref<Field>({
    type: '',
    label: '',
    placeholder: '',
    required: false,
    options: [],
    accept: '' // For file input types,
})

const selectedSectionIndex = ref<number | null>(null)
const selectedColumnIndex = ref<number | null>(null)
const selectedFieldIndex = ref<number | null>(null) // Track field index for editing

const addSection = (section: Section) => {
    sections.value.push(section)
}

const openFieldModal = (sectionIdx: number, colIdx: number) => {
    selectedSectionIndex.value = sectionIdx
    selectedColumnIndex.value = colIdx
    selectedFieldIndex.value = null // Not editing, just adding
    newField.value = { type: '', label: '', placeholder: '', required: false, options: [] }
    showFieldModal.value = true
}

const editFieldModal = (sectionIdx: number, colIdx: number, fieldIdx: number) => {
    selectedSectionIndex.value = sectionIdx
    selectedColumnIndex.value = colIdx
    selectedFieldIndex.value = fieldIdx // Set field index for editing
    const field = sections.value[sectionIdx].columns[colIdx].fields[fieldIdx]
    newField.value = { ...field }
    showFieldModal.value = true
    console.log('Editing field:', field)
}

const deleteField = (sectionIdx: number, colIdx: number, fieldIdx: number) => {
    confirm.require({
        message: 'Are you sure you want to delete this field?',
        header: 'Delete Field',
        icon: 'pi pi-exclamation-triangle',
        accept: () => {
            sections.value[sectionIdx].columns[colIdx].fields.splice(fieldIdx, 1)
            toast.add({
                severity: 'success',
                summary: 'Field Deleted',
                detail: 'Field deleted successfully.',
                group: "br",
                life: 3000,
            })
        },
        reject: () => {
            toast.add({
                severity: 'info',
                summary: 'Action Cancelled',
                detail: 'Field deletion cancelled.',
                group: "br",
                life: 3000,
            })
        }
    });
}

const addField = (field: Field) => {
    if (selectedSectionIndex.value === null || selectedColumnIndex.value === null) return;

    // Basic validation
    if (!field.type || !field.label || (field.type !== 'checkbox' && !field.placeholder)) {
        toast.add({
            severity: 'warn',
            summary: 'Validation Error',
            detail: 'Please fill in all required field details.',
            group: "br",
            life: 3000,
        });
        return;
    }

    // Type-specific validation
    const needsOptions = ['select', 'radio', 'checkbox'];
    if (needsOptions.includes(field.type) && (!field.options || field.options.length === 0)) {
        toast.add({
            severity: 'warn',
            summary: 'Missing Options',
            detail: `Please provide options for the "${field.type}" field.`,
            group: "br",
            life: 3000,
        });
        return;
    }

    if (field.type === 'file' && !field.accept) {
        toast.add({
            severity: 'warn',
            summary: 'Missing File Type',
            detail: 'Please specify accepted file types (e.g., image/*, .pdf).',
            group: "br",
            life: 3000,
        });
        return;
    }

    // All validations passed
    if (selectedFieldIndex.value !== null) {
        // Editing existing field
        sections.value[selectedSectionIndex.value].columns[selectedColumnIndex.value].fields[selectedFieldIndex.value] = { ...field }
        toast.add({
            severity: 'success',
            summary: 'Field Updated',
            detail: 'Field updated successfully.',
            group: "br",
            life: 3000,
        });
    } else {
        // Adding new field
        sections.value[selectedSectionIndex.value].columns[selectedColumnIndex.value].fields.push({ ...field });
        toast.add({
            severity: 'success',
            summary: 'Field Added',
            detail: 'Field added successfully.',
            group: "br",
            life: 3000,
        });
    }
    showFieldModal.value = false;
};


const moveSectionUp = (index: number) => {
    if (index === 0) {
        toast.add({
            severity: 'warn',
            summary: 'Top Section',
            detail: 'Section is already at the top.',
            group: "br",
            life: 3000,
        })
        return
    }
    const temp = sections.value[index]
    sections.value[index] = sections.value[index - 1]
    sections.value[index - 1] = temp;
    toast.add({
        severity: 'success',
        summary: 'Section Moved Up',
        detail: 'Section moved up successfully.',
        group: "br",
        life: 3000,
    })
}

const moveSectionDown = (index: number) => {
    if (index === sections.value.length - 1) {
        toast.add({
            severity: 'warn',
            summary: 'Bottom Section',
            detail: 'Section is already at the bottom.',
            group: "br",
            life: 3000,
        })
        return
    }
    const temp = sections.value[index]
    sections.value[index] = sections.value[index + 1]
    sections.value[index + 1] = temp;
    toast.add({
        severity: 'success',
        summary: 'Section Moved Down',
        detail: 'Section moved down successfully.',
        group: "br",
        life: 3000,
    });
}

const deleteSection = (index: number) => {
    confirm.require({
        message: 'Are you sure you want to delete this section?',
        header: 'Delete Section',
        icon: 'pi pi-exclamation-triangle',
        accept: () => {
            sections.value.splice(index, 1)
            toast.add({
                severity: 'success',
                summary: 'Section Deleted',
                detail: 'Section deleted successfully.',
                group: "br",
                life: 3000,
            })
        },
        reject: () => {
            toast.add({
                severity: 'info',
                summary: 'Action Cancelled',
                detail: 'Section deletion cancelled.',
                group: "br",
                life: 3000,
            })
        }
    });
}


</script>
