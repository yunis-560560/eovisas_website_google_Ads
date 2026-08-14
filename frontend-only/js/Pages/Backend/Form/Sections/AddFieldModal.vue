<template>
    <Dialog :visible="visible" @update:visible="$emit('update:visible', $event)"
        :header="isEdit ? 'Edit Field' : 'Add Field'" modal class="w-[30rem]">
        <div class="space-y-4">
            <!-- Field Type Dropdown -->
            <label for="field-type" class=" text-sm font-medium">Field Type</label>
            <Select :options="fieldTypeOptions" v-model="local.type" :invalid="!local.type" optionLabel="label" optionValue="value" placeholder="Select Field Type" class="w-full" />

            <!-- Label and Placeholder -->
            <InputText v-model="local.label" placeholder="Label" label="Field Label" required class="w-full"  :invalid="!local.label"/>
            <InputText v-model="local.placeholder" placeholder="Placeholder" label="Enter Placeholder" required class="w-full"  :invalid="!local.placeholder" />

            <!-- Required Checkbox -->
            <div class="flex items-center gap-2">
                <Checkbox v-model="local.required" id="required-checkbox" :binary="true" />
                <label for="required-checkbox" class="text-sm">Required</label>
            </div>

            <!-- Options input for select, radio, checkbox -->
            <div v-if="['select', 'radio', 'checkbox'].includes(local.type)" class="space-y-2">
                <label class="block text-sm font-medium">Options</label>
                <Chips v-model="local.options" class="w-full" separator="," placeholder="Type and press enter" label="Field Options" required />
            </div>

            <!-- Allowed File Types (for file input) -->
            <div v-if="local.type === 'file'" class="space-y-2">
                <label class="block text-sm font-medium">Allowed File Types</label>
                <MultiSelect v-model="local.accept" :options="fileExtensions" optionLabel="label" dataKey="value"
                    display="chip" placeholder="Select allowed file types" class="w-full" />
            </div>

            <!-- Submit Button -->
            <div class="flex justify-end">
                <Button :label="isEdit ? 'Update Field' : 'Add Field'" :icon="isEdit ? 'pi pi-check' : 'pi pi-plus'" @click="submit" />
            </div>
        </div>
    </Dialog>
</template>

<script setup lang="ts">
import { ref, watch, computed } from 'vue';
import { useToast } from 'primevue/usetoast';

const fileExtensions = [
    { label: 'JPEG (.jpeg)', value: '.jpeg' },
    { label: 'JPG (.jpg)', value: '.jpg' },
    { label: 'PNG (.png)', value: '.png' },
    { label: 'GIF (.gif)', value: '.gif' },
    { label: 'PDF (.pdf)', value: '.pdf' },
    { label: 'DOC (.doc)', value: '.doc' },
    { label: 'DOCX (.docx)', value: '.docx' },
    { label: 'XLS (.xls)', value: '.xls' },
    { label: 'XLSX (.xlsx)', value: '.xlsx' },
    { label: 'TXT (.txt)', value: '.txt' },
    { label: 'CSV (.csv)', value: '.csv' },
    { label: 'ZIP (.zip)', value: '.zip' },
    { label: 'RAR (.rar)', value: '.rar' },
];

const toast = useToast();

const props = defineProps<{
    visible: boolean;
    fieldTypes: string[];
    field?: any; // The field to edit, if any
}>();

const emit = defineEmits(['update:visible', 'add']);

const local = ref({
    type: '',
    label: '',
    placeholder: '',
    required: false,
    options: [] as string[],
    accept: '',
});

// Map fieldTypes to { label, value } for Select component
const fieldTypeOptions = computed(() =>
    props.fieldTypes.map(type => ({
        label: type.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase()),
        value: type
    }))
);

// Determine if editing or adding
const isEdit = computed(() => !!props.field);

// Watch for field prop changes to prefill values
watch(
    () => props.field,
    (field) => {
        if (field) {
            local.value = {
                type: field.type || '',
                label: field.label || '',
                placeholder: field.placeholder || '',
                required: field.required || false,
                options: Array.isArray(field.options) ? [...field.options] : [],
                accept: field.accept || '',
            };
        } else {
            local.value = {
                type: '',
                label: '',
                placeholder: '',
                required: false,
                options: [],
                accept: '',
            };
        }
    },
    { immediate: true }
);

const submit = () => {
    if (!local.value.type || !local.value.label || !local.value.placeholder) {
        toast.add({
            severity: 'warn',
            summary: 'Validation Error',
            detail: 'Field type, label, placeholder, and options are required.',
            group: 'br',
            life: 3000,
        });
        return;
    }

    if (['select', 'radio', 'checkbox'].includes(local.value.type) && local.value.options.length === 0) {
        toast.add({
            severity: 'warn',
            summary: 'Missing Options',
            detail: 'Please provide at least one option.',
            group: 'br',
            life: 3000,
        });
        return;
    }

    if (local.value.type === 'file' && !local.value.accept) {
        toast.add({
            severity: 'warn',
            summary: 'Missing File Type',
            detail: 'Please provide accepted file types.',
            group: 'br',
            life: 3000,
        });
        return;
    }

    emit('add', { ...local.value });
    emit('update:visible', false);

    // Reset only if adding, not editing
    if (!isEdit.value) {
        local.value = {
            type: '',
            label: '',
            placeholder: '',
            required: false,
            options: [],
            accept: '',
        };
    }
};
</script>
