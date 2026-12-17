import { computed } from 'vue'
import { useFavoriteStore } from '@/entities/favorite'
import { useProductsByIds } from '@/entities/product'

export function useFavoriteProducts() {
  const store = useFavoriteStore()
  const ids = computed(() => store.ids)
  return useProductsByIds(ids)
}
