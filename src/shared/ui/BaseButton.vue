<script setup lang="ts">
import PrimeButton from 'primevue/button'
import BaseSpinner from './BaseSpinner.vue'

withDefaults(
  defineProps<{
    variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
    type?: 'button' | 'submit'
    loading?: boolean
    disabled?: boolean
    block?: boolean
  }>(),
  {
    variant: 'primary',
    type: 'button',
    loading: false,
    disabled: false,
    block: false
  }
)

const emit = defineEmits<{
  click: [event: MouseEvent]
}>()

function onClick(event: MouseEvent) {
  emit('click', event)
}
</script>

<template>
  <PrimeButton
    class="button"
    :class="[`button--${variant}`, { 'button--block': block }]"
    :type="type"
    :disabled="disabled || loading"
    :loading="loading"
    :aria-busy="loading || undefined"
    @click="onClick"
  >
    <BaseSpinner v-if="loading" small />
    <slot />
  </PrimeButton>
</template>

<style scoped lang="scss">
.button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 10px 18px;
  border: 1px solid transparent;
  border-radius: var(--radius-small);
  font: inherit;
  font-weight: 600;
  cursor: pointer;
  transition:
    background-color 0.2s,
    opacity 0.2s;

  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }

  &--block {
    width: 100%;
  }

  &--primary {
    background: var(--color-primary);
    color: #ffffff;

    &:hover:not(:disabled) {
      background: var(--color-primary-hover);
    }
  }

  &--secondary {
    background: var(--color-surface);
    color: var(--color-text);
    border-color: var(--color-border);

    &:hover:not(:disabled) {
      background: var(--color-bg);
    }
  }

  &--ghost {
    background: transparent;
    color: var(--color-text);

    &:hover:not(:disabled) {
      background: var(--color-bg);
    }
  }

  &--danger {
    background: var(--color-danger);
    color: #ffffff;

    &:hover:not(:disabled) {
      opacity: 0.85;
    }
  }
}
</style>
