<script setup lang="ts">
import { formatPrice } from '@/shared/lib'

defineProps<{
  price: number
  oldPrice: number
  discount: number
}>()
</script>

<template>
  <div class="price">
    <span class="price__current">{{ formatPrice(price) }}</span>
    <span v-if="discount > 0" class="price__old">{{ formatPrice(oldPrice) }}</span>
  </div>
</template>

<style scoped lang="scss">
.price {
  display: flex;
  align-items: baseline;
  gap: 8px;

  &__current {
    font-size: 20px;
    font-weight: 700;
  }

  &__old {
    color: var(--color-muted);
    text-decoration: line-through;
    font-size: 14px;
  }
}
</style>
