<script setup lang="ts">
const props = defineProps<{
  modelValue: number
  min: number
  max: number
}>()

const emit = defineEmits<{
  'update:modelValue': [value: number]
}>()

function decrease() {
  if (props.modelValue > props.min) {
    emit('update:modelValue', props.modelValue - 1)
  }
}

function increase() {
  if (props.modelValue < props.max) {
    emit('update:modelValue', props.modelValue + 1)
  }
}
</script>

<template>
  <div class="quantity">
    <button class="quantity__button" type="button" :disabled="modelValue <= min" aria-label="Менше" @click="decrease">
      -
    </button>
    <span class="quantity__value">{{ modelValue }}</span>
    <button class="quantity__button" type="button" :disabled="modelValue >= max" aria-label="Більше" @click="increase">
      +
    </button>
  </div>
</template>

<style scoped lang="scss">
.quantity {
  display: inline-flex;
  align-items: center;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-small);
  overflow: hidden;

  &__button {
    width: 34px;
    height: 34px;
    border: none;
    background: var(--color-surface);
    color: var(--color-text);
    font-size: 18px;
    cursor: pointer;

    &:disabled {
      opacity: 0.4;
      cursor: not-allowed;
    }
  }

  &__value {
    min-width: 36px;
    text-align: center;
    font-weight: 600;
  }
}
</style>
