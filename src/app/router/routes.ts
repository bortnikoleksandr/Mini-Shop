import type { RouteRecordRaw } from 'vue-router'

export const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'catalog',
    component: () => import('@/pages/catalog').then((module) => module.CatalogPage),
    meta: { title: 'Каталог' }
  },
  {
    path: '/products/:id(\\d+)',
    name: 'product-details',
    component: () => import('@/pages/product-details').then((module) => module.ProductDetailsPage),
    meta: { title: 'Товар' }
  },
  {
    path: '/favorites',
    name: 'favorites',
    component: () => import('@/pages/favorites').then((module) => module.FavoritesPage),
    meta: { title: 'Обране' }
  },
  {
    path: '/cart',
    name: 'cart',
    component: () => import('@/pages/cart').then((module) => module.CartPage),
    meta: { title: 'Кошик' }
  },
  {
    path: '/checkout',
    name: 'checkout',
    component: () => import('@/pages/checkout').then((module) => module.CheckoutPage),
    meta: { title: 'Оформлення замовлення', requiresCart: true }
  },
  {
    path: '/orders',
    name: 'orders',
    component: () => import('@/pages/orders').then((module) => module.OrdersPage),
    meta: { title: 'Замовлення' }
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/pages/not-found').then((module) => module.NotFoundPage),
    meta: { title: 'Сторінку не знайдено' }
  }
]
