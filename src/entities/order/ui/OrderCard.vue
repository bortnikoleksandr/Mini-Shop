<script setup lang="ts">
import { BaseButton, BaseCard } from '@/shared/ui'
import { formatDate, formatPrice } from '@/shared/lib'
import type { Order } from '../model/types'

defineProps<{
  order: Order
}>()

const emit = defineEmits<{
  remove: [orderId: string]
}>()
</script>

<template>
  <BaseCard>
    <template #header>
      <div class="order__header">
        <strong>Замовлення {{ order.id }}</strong>
        <span class="order__date">{{ formatDate(order.createdAt) }}</span>
      </div>
    </template>
    <p class="order__customer">{{ order.customer.name }}, {{ order.customer.phone }}</p>
    <p class="order__customer">{{ order.customer.address }}</p>
    <ul class="order__lines">
      <li v-for="line in order.lines" :key="line.productId" class="order__line">
        <span>{{ line.title }} x {{ line.quantity }}</span>
        <span>{{ formatPrice(line.price * line.quantity) }}</span>
      </li>
    </ul>
    <template #footer>
      <div class="order__footer">
        <strong>Разом: {{ formatPrice(order.total) }}</strong>
        <BaseButton variant="danger" @click="emit('remove', order.id)">Скасувати</BaseButton>
      </div>
    </template>
  </BaseCard>
</template>

<style scoped lang="scss">
.order {
  &__header,
  &__footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 8px;
  }

  &__date {
    color: var(--color-muted);
    font-size: 14px;
  }

  &__customer {
    margin: 0 0 4px;
    color: var(--color-muted);
  }

  &__lines {
    list-style: none;
    margin: 12px 0 0;
    padding: 0;
  }

  &__line {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    padding: 6px 0;
    border-bottom: 1px dashed var(--color-border);
  }
}
</style>
