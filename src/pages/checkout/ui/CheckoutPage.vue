<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useCartStore } from '@/entities/cart'
import { CheckoutForm } from '@/features/checkout-form'
import { formatPrice } from '@/shared/lib'
import { BaseCard } from '@/shared/ui'

const router = useRouter()
const cart = useCartStore()

function onSuccess() {
  router.push({ name: 'orders' })
}
</script>

<template>
  <div>
    <h1>Оформлення замовлення</h1>
    <div class="checkout">
      <BaseCard title="Дані отримувача">
        <CheckoutForm @success="onSuccess" />
      </BaseCard>
      <BaseCard title="Ваше замовлення">
        <ul class="checkout__lines">
          <li v-for="item in cart.items" :key="item.productId" class="checkout__line">
            <span>{{ item.title }} x {{ item.quantity }}</span>
            <span>{{ formatPrice(item.price * item.quantity) }}</span>
          </li>
        </ul>
        <p class="checkout__total">Разом: {{ formatPrice(cart.totalPrice) }}</p>
      </BaseCard>
    </div>
  </div>
</template>

<style scoped lang="scss">
.checkout {
  display: grid;
  grid-template-columns: 3fr 2fr;
  gap: 24px;
  align-items: start;

  &__lines {
    list-style: none;
    margin: 0;
    padding: 0;
  }

  &__line {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    padding: 8px 0;
    border-bottom: 1px dashed var(--color-border);
  }

  &__total {
    margin: 16px 0 0;
    font-size: 18px;
    font-weight: 700;
  }
}

@media (max-width: 800px) {
  .checkout {
    grid-template-columns: 1fr;
  }
}
</style>
