import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { MAX_CART_QUANTITY } from '@/shared/config'
import type { CartItem, CartProductInput } from './types'

export const useCartStore = defineStore(
  'cart',
  () => {
    const items = ref<CartItem[]>([])

    const totalCount = computed(() => items.value.reduce((sum, item) => sum + item.quantity, 0))
    const totalPrice = computed(() => items.value.reduce((sum, item) => sum + item.price * item.quantity, 0))
    const isEmpty = computed(() => items.value.length === 0)

    function addProduct(product: CartProductInput) {
      const existing = items.value.find((item) => item.productId === product.id)
      if (existing) {
        existing.quantity = Math.min(existing.quantity + 1, MAX_CART_QUANTITY)
        return
      }
      items.value.push({
        productId: product.id,
        title: product.title,
        price: product.price,
        thumbnail: product.thumbnail,
        quantity: 1
      })
    }

    function setQuantity(productId: number, quantity: number) {
      const existing = items.value.find((item) => item.productId === productId)
      if (existing) {
        existing.quantity = Math.max(1, Math.min(quantity, MAX_CART_QUANTITY))
      }
    }

    function removeProduct(productId: number) {
      items.value = items.value.filter((item) => item.productId !== productId)
    }

    function clear() {
      items.value = []
    }

    return { items, totalCount, totalPrice, isEmpty, addProduct, setQuantity, removeProduct, clear }
  },
  { persist: true }
)
