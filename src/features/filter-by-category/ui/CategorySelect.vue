<script setup lang="ts">
import { computed } from 'vue'
import type { Category } from '@/entities/category'
import { BaseSelect } from '@/shared/ui'

const props = defineProps<{
  modelValue: string
  categories: Category[]
  disabled?: boolean
}>()

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const options = computed(() => {
  const list = props.categories.map((category) => ({ value: category.slug, label: category.name }))
  return [{ value: '', label: 'Усі категорії' }, ...list]
})
</script>

<template>
  <BaseSelect
    :model-value="modelValue"
    label="Категорія"
    :options="options"
    :disabled="disabled"
    @update:model-value="emit('update:modelValue', $event)"
  />
</template>
