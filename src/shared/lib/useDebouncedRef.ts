import { onBeforeUnmount, ref, watch } from 'vue'
import type { Ref } from 'vue'

export function useDebouncedRef(source: Ref<string>, delay: number): Ref<string> {
  const debounced = ref(source.value)
  let timer: ReturnType<typeof setTimeout> | undefined

  watch(source, (value) => {
    clearTimeout(timer)
    timer = setTimeout(() => {
      debounced.value = value
    }, delay)
  })

  onBeforeUnmount(() => {
    clearTimeout(timer)
  })

  return debounced
}
