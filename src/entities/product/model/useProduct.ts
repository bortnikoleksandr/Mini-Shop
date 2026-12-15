import { watch } from 'vue'
import type { Ref } from 'vue'
import { useRequest } from '@/shared/lib'
import { productRepository } from '../api/productRepository'

export function useProduct(id: Readonly<Ref<number>>) {
  const request = useRequest(() => productRepository.getById(id.value))

  watch(
    id,
    () => {
      request.run()
    },
    { immediate: true }
  )

  return {
    product: request.data,
    loading: request.loading,
    error: request.error,
    reload: request.run
  }
}
