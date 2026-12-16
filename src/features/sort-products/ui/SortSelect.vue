<script setup lang="ts">
import { PRODUCT_SORT_OPTIONS, isProductSort } from '@/entities/product'
import type { ProductSort } from '@/entities/product'
import { BaseSelect } from '@/shared/ui'

defineProps<{
  modelValue: ProductSort
}>()

const emit = defineEmits<{
  'update:modelValue': [value: ProductSort]
}>()

function onChange(value: string) {
  if (isProductSort(value)) {
    emit('update:modelValue', value)
  }
}
</script>

<template>
  <BaseSelect :model-value="modelValue" label="Сортування" :options="PRODUCT_SORT_OPTIONS" @update:model-value="onChange" />
</template>
