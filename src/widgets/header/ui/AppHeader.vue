<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { useCartStore } from '@/entities/cart'
import { useFavoriteStore } from '@/entities/favorite'
import { useOrderStore } from '@/entities/order'
import { ThemeToggle } from '@/features/toggle-theme'
import { BaseBadge } from '@/shared/ui'

const cart = useCartStore()
const favorites = useFavoriteStore()
const orders = useOrderStore()
</script>

<template>
  <header class="header">
    <div class="header__inner">
      <RouterLink class="header__logo" :to="{ name: 'catalog' }">Mini Shop</RouterLink>
      <nav class="header__nav" aria-label="Головне меню">
        <RouterLink class="header__link" :to="{ name: 'catalog' }">Каталог</RouterLink>
        <RouterLink class="header__link" :to="{ name: 'favorites' }">
          Обране
          <BaseBadge v-if="favorites.count > 0" tone="accent">{{ favorites.count }}</BaseBadge>
        </RouterLink>
        <RouterLink class="header__link" :to="{ name: 'cart' }">
          Кошик
          <BaseBadge v-if="cart.totalCount > 0" tone="accent">{{ cart.totalCount }}</BaseBadge>
        </RouterLink>
        <RouterLink class="header__link" :to="{ name: 'orders' }">
          Замовлення
          <BaseBadge v-if="orders.count > 0" tone="accent">{{ orders.count }}</BaseBadge>
        </RouterLink>
      </nav>
      <ThemeToggle />
    </div>
  </header>
</template>

<style scoped lang="scss">
.header {
  position: sticky;
  top: 0;
  z-index: 10;
  background: var(--color-surface);
  border-bottom: 1px solid var(--color-border);

  &__inner {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 12px 24px;
    max-width: 1200px;
    margin: 0 auto;
    padding: 12px 16px;
  }

  &__logo {
    font-size: 22px;
    font-weight: 800;
    color: var(--color-primary);
    text-decoration: none;
  }

  &__nav {
    display: flex;
    flex: 1;
    flex-wrap: wrap;
    gap: 4px 16px;
  }

  &__link {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 6px 4px;
    color: var(--color-text);
    font-weight: 600;
    text-decoration: none;
    border-bottom: 2px solid transparent;

    &.router-link-exact-active {
      color: var(--color-primary);
      border-bottom-color: var(--color-primary);
    }
  }
}
</style>
