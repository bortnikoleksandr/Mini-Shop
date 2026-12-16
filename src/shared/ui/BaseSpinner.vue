<script setup lang="ts">
withDefaults(
  defineProps<{
    small?: boolean
  }>(),
  { small: false }
)
</script>

<template>
  <span class="spinner" :class="{ 'spinner--small': small }" role="status" aria-label="Завантаження"></span>
</template>

<style scoped lang="scss">
.spinner {
  display: inline-block;
  width: 36px;
  height: 36px;
  border: 4px solid var(--color-border);
  border-top-color: var(--color-primary);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;

  &--small {
    width: 16px;
    height: 16px;
    border-width: 2px;
  }
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
