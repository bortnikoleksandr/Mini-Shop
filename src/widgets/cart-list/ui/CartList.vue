<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { CartItemRow, useCartStore } from '@/entities/cart'
import { formatPrice, useToast } from '@/shared/lib'
import { BaseButton, BaseCard } from '@/shared/ui'

const cart = useCartStore()
const toast = useToast()

function onRemove(productId: number) {
  cart.removeProduct(productId)
  toast.info('Товар видалено з кошика')
}

function onClear() {
  cart.clear()
  toast.info('Кошик очищено')
}
</script>

<template>
  <div v-if="cart.isEmpty" class="cart-list__empty">
    <p>Кошик порожній</p>
    <RouterLink :to="{ name: 'catalog' }">
      <BaseButton>До каталогу</BaseButton>
    </RouterLink>
  </div>
  <BaseCard v-else title="Ваші товари">
    <TransitionGroup name="row" tag="div">
      <CartItemRow
        v-for="item in cart.items"
        :key="item.productId"
        :item="item"
        @change-quantity="cart.setQuantity"
        @remove="onRemove"
      />
    </TransitionGroup>
    <template #footer>
      <div class="cart-list__footer">
        <BaseButton variant="ghost" @click="onClear">Очистити кошик</BaseButton>
        <div class="cart-list__summary">
          <strong>Разом: {{ formatPrice(cart.totalPrice) }}</strong>
          <RouterLink :to="{ name: 'checkout' }">
            <BaseButton>Оформити замовлення</BaseButton>
          </RouterLink>
        </div>
      </div>
    </template>
  </BaseCard>
</template>

<style scoped lang="scss">
.cart-list {
  &__empty {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 16px;
    padding: 48px 16px;
    color: var(--color-muted);
  }

  &__footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 12px;
  }

  &__summary {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 16px;
  }
}

.row-enter-active,
.row-leave-active {
  transition: all 0.3s;
}

.row-enter-from,
.row-leave-to {
  opacity: 0;
  transform: translateX(20px);
}
</style>
