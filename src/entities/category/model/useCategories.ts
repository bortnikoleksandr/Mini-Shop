import { computed, onMounted } from 'vue'
import { useRequest } from '@/shared/lib'
import { categoryRepository } from '../api/categoryRepository'

export function useCategories() {
  const request = useRequest(() => categoryRepository.getAll())

  onMounted(() => {
    request.run()
  })

  const categories = computed(() => request.data.value ?? [])

  return {
    categories,
    loading: request.loading,
    error: request.error,
    reload: request.run
  }
}
