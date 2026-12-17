<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { BaseButton } from '@/shared/ui'
</script>

<template>
  <div class="not-found">
    <h1 class="not-found__code">404</h1>
    <p>Сторінку не знайдено</p>
    <RouterLink :to="{ name: 'catalog' }">
      <BaseButton>На головну</BaseButton>
    </RouterLink>
  </div>
</template>

<style scoped lang="scss">
.not-found {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: 64px 16px;

  &__code {
    margin: 0;
    font-size: 72px;
    color: var(--color-primary);
  }
}
</style>
