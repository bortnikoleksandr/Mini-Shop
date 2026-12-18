<script setup lang="ts">
import { useId } from 'vue'
import Textarea from 'primevue/textarea'

withDefaults(
  defineProps<{
    modelValue: string
    label?: string
    placeholder?: string
    error?: string
    rows?: number
  }>(),
  {
    label: '',
    placeholder: '',
    error: '',
    rows: 4
  }
)

const emit = defineEmits<{
  'update:modelValue': [value: string]
  blur: []
}>()

const textareaId = useId()

function onInput(value: string) {
  emit('update:modelValue', value)
}
</script>

<template>
  <div class="field">
    <label v-if="label" class="field__label" :for="textareaId">{{ label }}</label>
    <Textarea
      :id="textareaId"
      class="field__control"
      :class="{ 'field__control--invalid': error }"
      :model-value="modelValue"
      :invalid="Boolean(error)"
      :aria-describedby="error ? `${textareaId}-error` : undefined"
      :placeholder="placeholder"
      :rows="rows"
      @update:model-value="onInput"
      @blur="emit('blur')"
    />
    <p v-if="error" :id="`${textareaId}-error`" class="field__error">{{ error }}</p>
  </div>
</template>

<style scoped lang="scss">
.field {
  display: flex;
  flex-direction: column;
  gap: 6px;

  &__label {
    font-size: 14px;
    font-weight: 600;
  }

  &__control {
    width: 100%;
    padding: 10px 12px;
    border: 1px solid var(--color-border);
    border-radius: var(--radius-small);
    background: var(--color-surface);
    color: var(--color-text);
    font: inherit;
    resize: vertical;

    &:focus {
      outline: 2px solid var(--color-primary);
      outline-offset: 1px;
    }

    &--invalid {
      border-color: var(--color-danger);
    }
  }

  &__error {
    margin: 0;
    font-size: 13px;
    color: var(--color-danger);
  }
}
</style>
