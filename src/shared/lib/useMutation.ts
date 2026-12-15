import { ref } from 'vue'
import { getErrorMessage } from '../api'

export function useMutation<Arg, Result>(task: (arg: Arg) => Promise<Result>) {
  const pending = ref(false)
  const error = ref('')

  async function execute(arg: Arg): Promise<Result | null> {
    pending.value = true
    error.value = ''
    try {
      return await task(arg)
    } catch (caught) {
      error.value = getErrorMessage(caught)
      return null
    } finally {
      pending.value = false
    }
  }

  return { pending, error, execute }
}
