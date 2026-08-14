<template>
    <div :class="sectionBorderClass">
        <!-- Section Header -->
        <div class="flex justify-between items-center mb-6" v-if="section.heading != 'above'">
            <h3 class="text-2xl font-semibold text-gray-800">
                {{ section.heading || 'Untitled Section' }}
            </h3>
            <!-- Disabled for now #TODO -->
            <div class="flex gap-2">
                <Button icon="pi pi-arrow-up" severity="secondary" text rounded class="hover:bg-gray-100" @click="$emit('move-up')" />
                <Button icon="pi pi-arrow-down" severity="secondary" text rounded class="hover:bg-gray-100" @click="$emit('move-down')" />
                <Button icon="pi pi-trash" severity="danger" text rounded class="hover:bg-red-50" @click="$emit('delete')" />
            </div>
        </div>

        <!-- Columns -->
        <div :class="`grid gap-6 ${gridClass(section.layout)}`">
            <div v-for="(column, colIndex) in section.columns" :key="colIndex"
                class="border border-gray-200 bg-gray-50 p-5 rounded-xl space-y-4 transition hover:shadow-md">

                <!-- Fields -->
                <div v-for="(field, fieldIndex) in column.fields" :key="fieldIndex"
                    class="p-4 bg-white rounded-lg shadow-sm text-sm border border-gray-200 space-y-1">
                    <div class="flex justify-between items-center">
                        <div>
                            <div class="font-medium text-gray-800">{{ field.label }}
                                <span class="text-xs text-gray-400 capitalize">({{ field.type.replace(/([A-Z])/g, ' $1').replace(/^./, (str: string) => str.toUpperCase()) }})</span>
                            </div>
                            <div class="text-xs text-gray-500">Placeholder: {{ field.placeholder }}</div>
                            <div class="text-xs text-gray-500">Required: {{ field.required ? 'Yes' : 'No' }}</div>
                            <div v-if="field.options.length > 0" class="text-xs text-gray-500">
                                Options: {{ field.options.join(', ') }}
                            </div>
                            <div v-if="field.accept" class="text-xs text-gray-500">Accept: {{ field.accept }}</div>
                        </div>
                        <div class="flex flex-col items-center">
                            <button class="mt-2 text-blue-600 hover:text-blue-800 cursor-pointer p-1 flex items-center gap-1"
                                @click="$emit('edit-field', colIndex, fieldIndex)">
                                <i class="pi pi-pencil"></i>
                            </button>
                            <button class="mt-2 text-red-600 hover:text-red-800 cursor-pointer p-1 flex items-center gap-1"
                                @click="$emit('delete-field', colIndex, fieldIndex)">
                                <i class="pi pi-trash"></i>
                            </button>
                        </div>
                    </div>

                </div>

                <!-- Add Field Button -->
                <Button icon="pi pi-plus" label="Add Field" outlined class="w-full justify-center hover:bg-gray-100"
                    @click="$emit('add-field', colIndex)" />
            </div>
        </div>
    </div>
</template>


<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{
    section: any
    sectionIndex: number
    beforeSection?: any
    afterSection?: any
}>()
defineEmits(['add-field', 'move-up', 'move-down', 'delete', 'edit-field', 'delete-field'])

const gridClass = (layout: number) => {
    return layout === 1 ? 'grid-cols-1' : layout === 2 ? 'grid-cols-2' : 'grid-cols-3'
}
const sectionBorderClass = computed(() => {
  const heading = props.section.heading;
  const before = props.beforeSection?.heading ?? null;
  const after = props.afterSection?.heading ?? null;

  let base = 'border border-gray-300 bg-white p-6 ';
  let corners = '';

  const isAbove = heading === 'above';
  const beforeIsNull = before === null;
  const afterIsAbove = after === 'above';

  if (beforeIsNull && !isAbove) {
    // First section and NOT above: top rounded
    corners += 'rounded-tl-3xl rounded-tr-3xl ';
    // Bottom rounded only if after is NOT above
    if (!afterIsAbove) {
      corners += 'rounded-bl-3xl rounded-br-3xl ';
    }
  } else if (isAbove) {
    // Current section is 'above'
    // Top corners square (no rounding)
    // Bottom corners rounded if after is NOT above
    if (!afterIsAbove) {
      corners += 'rounded-bl-3xl rounded-br-3xl ';
    }
  } else {
    // Current section NOT 'above' and NOT first
    // Top corners rounded
    corners += 'rounded-tl-3xl rounded-tr-3xl ';
    // Bottom rounded only if after is NOT above
    if (!afterIsAbove) {
      corners += 'rounded-bl-3xl rounded-br-3xl ';
    }
  }

  // Shadows and margins
  if (isAbove && afterIsAbove) {
    // If current and next are 'above', no margin
    corners += 'shadow-sm'; // only shadow, no margin
  } else if (isAbove) {
    corners += 'mb-6 shadow-sm'; // above section with no 'above' after: margin-bottom
  } else {
    corners += 'mt-6 shadow-lg'; // regular section: margin-top
  }

  return base + corners;
});
</script>
