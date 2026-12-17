<script setup lang="ts">
import { prefetchProduct, ProductCard } from '@/entities/product'
import type { Product } from '@/entities/product'
import { AddToCartButton } from '@/features/add-to-cart'
import { FavoriteButton } from '@/features/toggle-favorite'
import { AsyncState, BasePagination } from '@/shared/ui'

defineProps<{
  products: Product[]
  loading: boolean
  error: string
  empty: boolean
  page: number
  totalPages: number
}>()

const emit = defineEmits<{
  retry: []
  'update:page': [value: number]
}>()
</script>

<template>
  <AsyncState
    :loading="loading"
    :error="error"
    :empty="empty"
    empty-text="За вашим запитом товарів не знайдено"
    @retry="emit('retry')"
  >
    <TransitionGroup name="grid" tag="div" class="product-list">
      <ProductCard v-for="product in products" :key="product.id" :product="product" @hover="prefetchProduct">
        <template #actions>
          <AddToCartButton :product="product" :disabled="!product.inStock" block />
          <FavoriteButton :product-id="product.id" />
        </template>
      </ProductCard>
    </TransitionGroup>
    <BasePagination :page="page" :total-pages="totalPages" @update:page="emit('update:page', $event)" />
  </AsyncState>
</template>

<style scoped lang="scss">
.product-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 20px;
}

.grid-enter-active {
  transition: all 0.3s;
}

.grid-enter-from {
  opacity: 0;
  transform: translateY(12px);
}
</style>
