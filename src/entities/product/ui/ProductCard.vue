<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { BaseBadge } from '@/shared/ui'
import type { Product } from '../model/types'
import ProductPrice from './ProductPrice.vue'
import ProductRating from './ProductRating.vue'

defineProps<{
  product: Product
}>()

const emit = defineEmits<{
  hover: [id: number]
}>()
</script>

<template>
  <article class="product-card" @mouseenter="emit('hover', product.id)">
    <RouterLink class="product-card__image-link" :to="{ name: 'product-details', params: { id: product.id } }">
      <img class="product-card__image" :src="product.thumbnail" :alt="product.title" loading="lazy" />
      <BaseBadge v-if="product.discount > 0" class="product-card__badge" tone="danger">
        -{{ product.discount }}%
      </BaseBadge>
    </RouterLink>
    <div class="product-card__content">
      <p class="product-card__category">{{ product.category }}</p>
      <RouterLink class="product-card__title" :to="{ name: 'product-details', params: { id: product.id } }">
        {{ product.title }}
      </RouterLink>
      <ProductRating :rating="product.rating" />
      <ProductPrice :price="product.price" :old-price="product.oldPrice" :discount="product.discount" />
      <p v-if="!product.inStock" class="product-card__stock">Немає в наявності</p>
    </div>
    <div v-if="$slots.actions" class="product-card__actions">
      <slot name="actions" />
    </div>
  </article>
</template>

<style scoped lang="scss">
.product-card {
  display: flex;
  flex-direction: column;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  overflow: hidden;
  transition:
    transform 0.2s,
    box-shadow 0.2s;

  &:hover {
    transform: translateY(-3px);
    box-shadow: var(--shadow);
  }

  &__image-link {
    position: relative;
    display: block;
    background: var(--color-bg);
  }

  &__image {
    display: block;
    width: 100%;
    aspect-ratio: 1 / 1;
    object-fit: contain;
  }

  &__badge {
    position: absolute;
    top: 10px;
    left: 10px;
  }

  &__content {
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 6px;
    padding: 14px 16px 8px;
  }

  &__category {
    margin: 0;
    font-size: 12px;
    text-transform: uppercase;
    color: var(--color-muted);
  }

  &__title {
    font-weight: 600;
    color: var(--color-text);
    text-decoration: none;

    &:hover {
      color: var(--color-primary);
    }
  }

  &__stock {
    margin: 0;
    font-size: 13px;
    color: var(--color-danger);
  }

  &__actions {
    display: flex;
    gap: 8px;
    padding: 8px 16px 16px;
  }
}
</style>
