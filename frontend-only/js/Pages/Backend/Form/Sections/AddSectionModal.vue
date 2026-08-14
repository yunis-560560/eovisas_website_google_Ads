<template>
    <Dialog :visible="visible" @update:visible="$emit('update:visible', $event)" header="Add Section" modal style="width: 30rem">
        <div class="space-y-3">
            <div v-if="!useAboveSection">
                <label for="section-heading">Section Heading</label>
                <InputText v-model="local.heading" placeholder="Section Heading" :invalid="!local.heading"
                    class="w-full" required id="section-heading" />
            </div>

            <div class="flex flex-col gap-3">
                <label>Layout Columns</label>
                <div class="flex gap-4">
                    <div>
                        <RadioButton inputId="layout-1" name="layout" :value="1" v-model="local.layout" />
                        <label for="layout-1" class="ml-2">1 Column</label>
                    </div>
                    <div>
                        <RadioButton inputId="layout-2" name="layout" :value="2" v-model="local.layout" />
                        <label for="layout-2" class="ml-2">2 Columns</label>
                    </div>
                </div>
            </div>
            <ToggleButton v-model="useAboveSection" onIcon="pi pi-check" offIcon="pi pi-times"
                @click="toggleHeading"
                :on-label="'Use Above Section'" :off-label="'Do Not Use Above Section'"
                aria-label="Confirmation" />
                <br>
            <Button label="Add" @click="submit" />
        </div>
    </Dialog>
</template>

<script setup lang="ts">
import { useToast } from 'primevue';
import { ref } from 'vue';

const props = defineProps<{
    visible: boolean
}>()

const emit = defineEmits(['update:visible', 'add'])

const useAboveSection = ref(false);

const local = ref({
    heading: 'New Section',
    layout: 1,
})

const toggleHeading = () => {
    if (useAboveSection.value) {
        local.value.heading = 'above'
    } else {
        local.value.heading = '';
    }
}

const toast = useToast();
const submit = () => {
    if (!local.value.heading) {
        toast.add({
            severity: 'error',
            summary: 'Error',
            detail: 'Please enter a section heading',
            group: "br",
            life: 3000,
        });
        return;
    }
    const layout = local.value.layout
    const newId = Date.now();
    const columns = Array.from({ length: layout }, () => ({ fields: [] }))
    emit('add', {
        id: newId,
        heading: local.value.heading,
        layout,
        columns,
    })
    emit('update:visible', false)
    local.value = { heading: '', layout: 1 }
}
</script>
