import { ref } from 'vue'
import { defineStore } from 'pinia'

export type ToastType = 'success' | 'error' | 'info'

export interface ToastItem {
  id: number
  type: ToastType
  message: string
}

export const useToastStore = defineStore('toast', () => {
  const items = ref<ToastItem[]>([])
  let nextId = 1

  function remove(id: number) {
    items.value = items.value.filter((item) => item.id !== id)
  }

  function push(type: ToastType, message: string) {
    const id = nextId
    nextId += 1
    items.value = [...items.value, { id, type, message }]
    setTimeout(() => remove(id), 4000)
  }

  return { items, push, remove }
})

export function useToast() {
  const store = useToastStore()

  function success(message: string) {
    store.push('success', message)
  }

  function error(message: string) {
    store.push('error', message)
  }

  function info(message: string) {
    store.push('info', message)
  }

  return { success, error, info }
}
