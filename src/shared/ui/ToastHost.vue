<script setup lang="ts">
import { useToastStore } from '../lib'

const store = useToastStore()
</script>

<template>
  <TransitionGroup name="toast" tag="div" class="toasts">
    <div v-for="item in store.items" :key="item.id" class="toasts__item" :class="`toasts__item--${item.type}`">
      <span>{{ item.message }}</span>
      <button class="toasts__close" type="button" aria-label="Закрити" @click="store.remove(item.id)">x</button>
    </div>
  </TransitionGroup>
</template>

<style scoped lang="scss">
.toasts {
  position: fixed;
  right: 16px;
  bottom: 16px;
  z-index: 100;
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-width: calc(100vw - 32px);

  &__item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    min-width: 240px;
    padding: 12px 16px;
    border-radius: var(--radius-small);
    color: #ffffff;
    box-shadow: var(--shadow);

    &--success {
      background: var(--color-success);
    }

    &--error {
      background: var(--color-danger);
    }

    &--info {
      background: var(--color-primary);
    }
  }

  &__close {
    border: none;
    background: transparent;
    color: inherit;
    font-size: 16px;
    cursor: pointer;
  }
}

.toast-enter-active,
.toast-leave-active {
  transition: all 0.3s;
}

.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateX(30px);
}
</style>
