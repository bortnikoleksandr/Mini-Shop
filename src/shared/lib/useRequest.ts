import { ref, shallowRef } from 'vue'
import { getErrorMessage } from '../api'

export function useRequest<T>(task: () => Promise<T>) {
  const data = shallowRef<T | null>(null)
  const loading = ref(false)
  const error = ref('')
  let lastCall = 0

  async function run() {
    lastCall += 1
    const current = lastCall
    loading.value = true
    error.value = ''
    try {
      const result = await task()
      if (current === lastCall) {
        data.value = result
      }
    } catch (caught) {
      if (current === lastCall) {
        data.value = null
        error.value = getErrorMessage(caught)
      }
    } finally {
      if (current === lastCall) {
        loading.value = false
      }
    }
  }

  return { data, loading, error, run }
}
