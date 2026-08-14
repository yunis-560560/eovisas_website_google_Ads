<template>
    <div class="p-6 bg-white rounded-xl   mx-auto">
        <h2 class="text-2xl font-bold mb-6 text-start">Visa Type Selection</h2>
        <ul class="space-y-6">
            <li v-for="(type, index) in visatypes" :key="index" class="border p-4 rounded-lg">
                <div class="font-semibold text-lg mb-2">{{ type.label }}</div>
                <div class="flex flex-wrap items-center gap-4">
                    <template v-for="option in visasformoption" :key="option.value">
                        <RadioButton v-model="visaSelections[type.value as VisaType]"
                            :inputId="option.value + '_' + type.value" :name="type.value + '_visa_option'"
                            :value="option.value" />
                        <label :for="option.value + '_' + type.value" class="mr-4">{{ option.label }}</label>
                    </template>
                </div>
                <div v-if="['checklist', 'evisas', 'static_form'].includes(visaSelections[type.value as VisaType])" class="mt-4">
                    <div class="card flex flex-row items-center gap-6">
                        <FileUpload mode="basic" severity="contrast" class="p-button-outlined"
                            @select="onFileSelect($event, type.value as VisaType)" />
                    </div>

                    <div v-if="errors[`checklistFiles.${type.value}`]" class="text-red-500 text-sm mt-1">
                        {{ errors[`checklistFiles.${type.value}`] }}
                    </div>
                    <a v-if="defineProp?.country?.visatypesdata[type.value] || ''"
                        :href="defineProp?.country?.visatypesdata[type.value]" target="_blank" rel="noopener"
                        class="inline-flex mt-2 items-center gap-2 text-white bg-black hover:bg-grey-700 px-4 py-2 rounded-md text-sm transition">
                        <i class="pi pi-external-link"></i>
                        View Checklist
                    </a>
                </div>
            </li>
        </ul>

        <!-- Submit Button -->
        <div class="mt-8 text-right">
            <Button label="Submit" icon="pi pi-check" @click="submitVisas" severity="contrast" :loading="form.processing" />
        </div>
    </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import RadioButton from 'primevue/radiobutton'
import Button from 'primevue/button'
import { useToast } from 'primevue/usetoast'
import { useForm } from '@inertiajs/vue3'
import routevisaTypes from '../../../../routes/admin/country-visaTypes'
type VisaType = 'business' | 'tourist' | 'student';

const visasformoption = ref([
    { label: 'E Visas', value: 'evisas' },
    { label: 'Checklist', value: 'checklist' },
    { label: 'Student', value: 'static_form' },
    { label: 'None', value: 'none' }
]);
const visatypes = ref([
    { label: 'Business Visa', value: 'business' },
    { label: 'Tourist Visa', value: 'tourist' },
    { label: 'Student Visa', value: 'student' },
]);
const defineProp = defineProps({
    country: {
        type: Object,
        required: true,
    },
    appName: {
        type: String,
        required: true,
    },
});
const visaSelections = ref<Record<VisaType, string>>({
    business: defineProp.country.visa_types_data?.business || 'evisas',
    tourist: defineProp.country.visa_types_data?.tourist || 'evisas',
    student: defineProp.country.visa_types_data?.student || 'static_form'
});
const checklistFiles = ref<Record<VisaType, File | null>>({
    business: null,
    tourist: null,
    student: null
});
const onFileSelect = (event: any, type: VisaType) => {
    checklistFiles.value[type] = event.files[0];
    console.log(`Files selected for ${type}:`, checklistFiles.value[type]);
};
const form = useForm({
    visaSelections: { ...visaSelections.value },
    checklistFiles: { ...checklistFiles.value }
});


watch(visaSelections, (newVal) => {
    form.visaSelections = { ...newVal };
}, { deep: true });
const toast = useToast();
const submitVisas = () => {
    form.checklistFiles = { ...checklistFiles.value };
    form.post(routevisaTypes.url({ id: defineProp.country.id }), {
        onSuccess: () => {
            toast.add({ severity: 'success', summary: 'Success', detail: 'Visa types submitted successfully!', life: 3000 });
        }
    });
}

const errors = computed(() => form.errors as any);
</script>

<style scoped>
/* Optional additional styles */
</style>
