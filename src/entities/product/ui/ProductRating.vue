<script setup lang="ts">
defineProps<{
  rating: number
  count?: number
}>()
</script>

<template>
  <span class="rating">
    <span class="rating__star">★</span>
    <span class="rating__value">{{ rating.toFixed(1) }}</span>
    <span v-if="count !== undefined" class="rating__count">({{ count }})</span>
  </span>
</template>

<style scoped lang="scss">
.rating {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 14px;

  &__star {
    color: var(--color-star);
  }

  &__value {
    font-weight: 600;
  }

  &__count {
    color: var(--color-muted);
  }
}
</style>
