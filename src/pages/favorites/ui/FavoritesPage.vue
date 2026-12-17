<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { prefetchProduct, ProductCard } from '@/entities/product'
import { AddToCartButton } from '@/features/add-to-cart'
import { FavoriteButton } from '@/features/toggle-favorite'
import { AsyncState, BaseButton } from '@/shared/ui'
import { useFavoriteProducts } from '../model/useFavoriteProducts'

const { products, isEmpty, loading, error, reload } = useFavoriteProducts()
</script>

<template>
  <div>
    <h1>Обране</h1>
    <AsyncState :loading="loading" :error="error" :empty="isEmpty" @retry="reload">
      <template #empty>
        <p class="favorites__empty">У вас поки немає обраних товарів</p>
        <RouterLink :to="{ name: 'catalog' }">
          <BaseButton>До каталогу</BaseButton>
        </RouterLink>
      </template>
      <TransitionGroup name="grid" tag="div" class="favorites__list">
        <ProductCard v-for="product in products" :key="product.id" :product="product" @hover="prefetchProduct">
          <template #actions>
            <AddToCartButton :product="product" :disabled="!product.inStock" block />
            <FavoriteButton :product-id="product.id" />
          </template>
        </ProductCard>
      </TransitionGroup>
    </AsyncState>
  </div>
</template>

<style scoped lang="scss">
.favorites {
  &__empty {
    margin: 0;
    color: var(--color-muted);
  }

  &__list {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
    gap: 20px;
  }
}

.grid-enter-active,
.grid-leave-active {
  transition: all 0.3s;
}

.grid-enter-from,
.grid-leave-to {
  opacity: 0;
  transform: scale(0.95);
}
</style>
