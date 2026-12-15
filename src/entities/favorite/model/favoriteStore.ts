import { computed, ref } from 'vue'
import { defineStore } from 'pinia'

export const useFavoriteStore = defineStore(
  'favorites',
  () => {
    const ids = ref<number[]>([])

    const count = computed(() => ids.value.length)

    function has(productId: number): boolean {
      return ids.value.includes(productId)
    }

    function toggle(productId: number) {
      if (has(productId)) {
        ids.value = ids.value.filter((id) => id !== productId)
      } else {
        ids.value = [...ids.value, productId]
      }
    }

    function clear() {
      ids.value = []
    }

    return { ids, count, has, toggle, clear }
  },
  { persist: true }
)
