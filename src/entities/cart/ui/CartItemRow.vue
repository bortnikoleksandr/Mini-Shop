<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { formatPrice } from '@/shared/lib'
import { BaseButton, BaseQuantity } from '@/shared/ui'
import { MAX_CART_QUANTITY } from '../model/constants'
import type { CartItem } from '../model/types'

defineProps<{
  item: CartItem
}>()

const emit = defineEmits<{
  'change-quantity': [productId: number, quantity: number]
  remove: [productId: number]
}>()
</script>

<template>
  <div class="cart-row">
    <img class="cart-row__image" :src="item.thumbnail" :alt="item.title" />
    <div class="cart-row__info">
      <RouterLink class="cart-row__title" :to="{ name: 'product-details', params: { id: item.productId } }">
        {{ item.title }}
      </RouterLink>
      <span class="cart-row__price">{{ formatPrice(item.price) }}</span>
    </div>
    <BaseQuantity
      :model-value="item.quantity"
      :min="1"
      :max="MAX_CART_QUANTITY"
      @update:model-value="emit('change-quantity', item.productId, $event)"
    />
    <strong class="cart-row__total">{{ formatPrice(item.price * item.quantity) }}</strong>
    <BaseButton variant="ghost" @click="emit('remove', item.productId)">Видалити</BaseButton>
  </div>
</template>

<style scoped lang="scss">
.cart-row {
  display: grid;
  grid-template-columns: 72px 1fr auto auto auto;
  align-items: center;
  gap: 16px;
  padding: 12px 0;
  border-bottom: 1px solid var(--color-border);

  &__image {
    width: 72px;
    height: 72px;
    object-fit: contain;
    background: var(--color-bg);
    border-radius: var(--radius-small);
  }

  &__info {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  &__title {
    font-weight: 600;
    color: var(--color-text);
    text-decoration: none;
  }

  &__price {
    color: var(--color-muted);
    font-size: 14px;
  }

  &__total {
    min-width: 90px;
    text-align: right;
  }
}

@media (max-width: 720px) {
  .cart-row {
    grid-template-columns: 64px 1fr;

    &__total {
      text-align: left;
    }
  }
}
</style>
