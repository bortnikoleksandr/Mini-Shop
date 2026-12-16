<script setup lang="ts">
defineProps<{
  title?: string
}>()
</script>

<template>
  <section class="card">
    <header v-if="title || $slots.header" class="card__header">
      <slot name="header">
        <h2 class="card__title">{{ title }}</h2>
      </slot>
    </header>
    <div class="card__body">
      <slot />
    </div>
    <footer v-if="$slots.footer" class="card__footer">
      <slot name="footer" />
    </footer>
  </section>
</template>

<style scoped lang="scss">
.card {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  box-shadow: var(--shadow);

  &__header {
    padding: 16px 20px;
    border-bottom: 1px solid var(--color-border);
  }

  &__title {
    margin: 0;
    font-size: 18px;
  }

  &__body {
    padding: 20px;
  }

  &__footer {
    padding: 16px 20px;
    border-top: 1px solid var(--color-border);
  }
}
</style>
