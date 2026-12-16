<script setup lang="ts">
import { useId } from 'vue'

withDefaults(
  defineProps<{
    modelValue: string
    label?: string
    type?: 'text' | 'email' | 'tel' | 'search'
    placeholder?: string
    error?: string
  }>(),
  {
    label: '',
    type: 'text',
    placeholder: '',
    error: ''
  }
)

const emit = defineEmits<{
  'update:modelValue': [value: string]
  blur: []
}>()

const inputId = useId()

function onInput(event: Event) {
  const target = event.target as HTMLInputElement
  emit('update:modelValue', target.value)
}
</script>

<template>
  <div class="field">
    <label v-if="label" class="field__label" :for="inputId">{{ label }}</label>
    <input
      :id="inputId"
      class="field__control"
      :class="{ 'field__control--invalid': error }"
      :type="type"
      :value="modelValue"
      :placeholder="placeholder"
      @input="onInput"
      @blur="emit('blur')"
    />
    <p v-if="error" class="field__error">{{ error }}</p>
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
