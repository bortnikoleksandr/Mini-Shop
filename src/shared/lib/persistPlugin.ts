import type { PiniaPluginContext } from 'pinia'

declare module 'pinia' {
  export interface DefineStoreOptionsBase<S, Store> {
    persist?: boolean
  }
}

export function persistPlugin(context: PiniaPluginContext) {
  if (!context.options.persist) {
    return
  }

  const key = `mini-shop:${context.store.$id}`

  try {
    const saved = localStorage.getItem(key)
    if (saved) {
      context.store.$patch(JSON.parse(saved))
    }
  } catch {
    localStorage.removeItem(key)
  }

  context.store.$subscribe(
    (_mutation, state) => {
      try {
        localStorage.setItem(key, JSON.stringify(state))
      } catch {
        return
      }
    },
    { detached: true }
  )
}
