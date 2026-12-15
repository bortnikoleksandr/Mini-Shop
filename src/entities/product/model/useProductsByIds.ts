import { computed, watch } from 'vue'
import type { Ref } from 'vue'
import { useRequest } from '@/shared/lib'
import { productRepository } from '../api/productRepository'

export function useProductsByIds(ids: Readonly<Ref<number[]>>) {
  const request = useRequest(() => productRepository.getByIds(ids.value))

  watch(
    ids,
    () => {
      const loaded = request.data.value
      if (!loaded) {
        request.run()
        return
      }
      const missing = ids.value.filter((id) => !loaded.some((product) => product.id === id))
      if (missing.length > 0) {
        request.run()
      }
    },
    { immediate: true }
  )

  const products = computed(() => {
    const loaded = request.data.value ?? []
    return loaded.filter((product) => ids.value.includes(product.id))
  })

  const isEmpty = computed(() => request.data.value !== null && products.value.length === 0)

  return {
    products,
    isEmpty,
    loading: request.loading,
    error: request.error,
    reload: request.run
  }
}
