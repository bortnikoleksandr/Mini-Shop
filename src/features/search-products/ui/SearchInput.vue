<script setup lang="ts">
import { ref, watch } from 'vue'
import { SEARCH_DELAY } from '@/shared/config'
import { useDebouncedRef } from '@/shared/lib'
import { BaseInput } from '@/shared/ui'

const props = defineProps<{
  modelValue: string
}>()

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const text = ref(props.modelValue)
const debouncedText = useDebouncedRef(text, SEARCH_DELAY)

watch(
  () => props.modelValue,
  (value) => {
    text.value = value
  }
)

watch(debouncedText, (value) => {
  if (value.trim() !== props.modelValue) {
    emit('update:modelValue', value.trim())
  }
})
</script>

<template>
  <BaseInput v-model="text" label="Пошук" type="search" placeholder="Назва товару" />
</template>
