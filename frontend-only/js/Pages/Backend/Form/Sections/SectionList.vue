<template>
    <div>
        <SectionItem v-for="(section, index) in sections" :key="section.id" :section="section" :section-index="index"
            @add-field="(colIdx: any) => $emit('add-field', index, colIdx)"
            @move-up="$emit('move-up', index)"
            :before-section="index > 0 ? sections[index - 1] : null"
            :after-section="index < sections.length - 1 ? sections[index + 1] : null"
            @move-down="$emit('move-down', index)"
            @edit-field="(colIdx: any, fieldIdx: number) => $emit('edit-field', index, colIdx, fieldIdx)"
            @delete-field="(colIdx: any, fieldIdx: number) => $emit('delete-field', index, colIdx, fieldIdx)"
            @delete="$emit('delete', index)" />
    </div>
</template>

<script setup lang="ts">
import SectionItem from './SectionItem.vue'

defineProps<{
    sections: any[],
}>()


defineEmits(['add-field', 'move-up', 'move-down', 'delete', 'edit-field', 'delete-field']);
</script>
