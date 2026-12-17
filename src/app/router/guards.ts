import type { Router } from 'vue-router'
import { useCartStore } from '@/entities/cart'
import { useToast } from '@/shared/lib'

export function setupGuards(router: Router) {
  router.beforeEach((to) => {
    if (to.meta.requiresCart) {
      const cart = useCartStore()
      if (cart.isEmpty) {
        useToast().info('Спочатку додайте товари в кошик')
        return { name: 'cart' }
      }
    }
    return true
  })

  router.afterEach((to) => {
    const title = to.meta.title ?? 'Mini Shop'
    document.title = `${title} | Mini Shop`
  })
}
