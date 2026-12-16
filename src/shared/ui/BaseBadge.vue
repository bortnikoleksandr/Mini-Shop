<script setup lang="ts">
withDefaults(
  defineProps<{
    tone?: 'neutral' | 'success' | 'danger' | 'accent'
  }>(),
  { tone: 'neutral' }
)
</script>

<template>
  <span class="badge" :class="`badge--${tone}`"><slot /></span>
</template>

<style scoped lang="scss">
.badge {
  display: inline-block;
  padding: 3px 10px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;

  &--neutral {
    background: var(--color-bg);
    color: var(--color-muted);
    border: 1px solid var(--color-border);
  }

  &--success {
    background: var(--color-success);
    color: #ffffff;
  }

  &--danger {
    background: var(--color-danger);
    color: #ffffff;
  }

  &--accent {
    background: var(--color-primary);
    color: #ffffff;
  }
}
</style>
