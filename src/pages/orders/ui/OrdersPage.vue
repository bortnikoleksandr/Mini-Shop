<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { OrderCard, useOrderStore } from '@/entities/order'
import { useToast } from '@/shared/lib'
import { BaseButton } from '@/shared/ui'

const store = useOrderStore()
const toast = useToast()

function onRemove(orderId: string) {
  store.remove(orderId)
  toast.info('Замовлення скасовано')
}
</script>

<template>
  <div>
    <h1>Мої замовлення</h1>
    <div v-if="store.orders.length === 0" class="orders__empty">
      <p>Замовлень ще немає</p>
      <RouterLink :to="{ name: 'catalog' }">
        <BaseButton>До каталогу</BaseButton>
      </RouterLink>
    </div>
    <TransitionGroup v-else name="order" tag="div" class="orders__list">
      <OrderCard v-for="order in store.orders" :key="order.id" :order="order" @remove="onRemove" />
    </TransitionGroup>
  </div>
</template>

<style scoped lang="scss">
.orders {
  &__empty {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 16px;
    padding: 48px 16px;
    color: var(--color-muted);
  }

  &__list {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }
}

.order-enter-active,
.order-leave-active {
  transition: all 0.3s;
}

.order-enter-from,
.order-leave-to {
  opacity: 0;
  transform: translateY(10px);
}
</style>
