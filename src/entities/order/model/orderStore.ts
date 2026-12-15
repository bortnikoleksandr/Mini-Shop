import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import type { Order } from './types'

export const useOrderStore = defineStore(
  'orders',
  () => {
    const orders = ref<Order[]>([])

    const count = computed(() => orders.value.length)

    function add(order: Order) {
      orders.value = [order, ...orders.value]
    }

    function remove(orderId: string) {
      orders.value = orders.value.filter((order) => order.id !== orderId)
    }

    return { orders, count, add, remove }
  },
  { persist: true }
)
