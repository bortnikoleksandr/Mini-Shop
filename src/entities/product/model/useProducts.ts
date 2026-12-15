import { computed, watch } from 'vue'
import type { Ref } from 'vue'
import { useRequest } from '@/shared/lib'
import { PAGE_SIZE } from '@/shared/config'
import { productRepository } from '../api/productRepository'
import type { ProductListParams, ProductPage } from './types'

const emptyPage: ProductPage = { items: [], total: 0 }

export function useProducts(params: Readonly<Ref<ProductListParams | null>>) {
  const request = useRequest(async () => {
    const current = params.value
    if (!current) {
      return emptyPage
    }
    return productRepository.getList(current)
  })

  watch(
    params,
    () => {
      request.run()
    },
    { immediate: true }
  )

  const items = computed(() => request.data.value?.items ?? [])
  const total = computed(() => request.data.value?.total ?? 0)
  const pageSize = computed(() => params.value?.pageSize ?? PAGE_SIZE)
  const totalPages = computed(() => Math.max(1, Math.ceil(total.value / pageSize.value)))
  const isEmpty = computed(
    () => request.data.value !== null && items.value.length === 0 && !request.loading.value && !request.error.value
  )

  return {
    items,
    total,
    totalPages,
    isEmpty,
    loading: request.loading,
    error: request.error,
    reload: request.run
  }
}
