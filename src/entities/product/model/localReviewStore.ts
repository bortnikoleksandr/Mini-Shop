import { ref } from 'vue'
import { defineStore } from 'pinia'
import type { Review } from './types'

export const useLocalReviewStore = defineStore(
  'local-reviews',
  () => {
    const byProduct = ref<Record<number, Review[]>>({})

    function getFor(productId: number): Review[] {
      return byProduct.value[productId] ?? []
    }

    function add(productId: number, review: Review) {
      const current = byProduct.value[productId] ?? []
      byProduct.value = { ...byProduct.value, [productId]: [review, ...current] }
    }

    function remove(productId: number, reviewId: string) {
      const current = byProduct.value[productId] ?? []
      byProduct.value = {
        ...byProduct.value,
        [productId]: current.filter((review) => review.id !== reviewId)
      }
    }

    return { byProduct, getFor, add, remove }
  },
  { persist: true }
)
