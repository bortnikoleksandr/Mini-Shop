<script setup lang="ts">
import BaseButton from './BaseButton.vue'
import BaseSpinner from './BaseSpinner.vue'

withDefaults(
  defineProps<{
    loading: boolean
    error: string
    empty: boolean
    emptyText?: string
  }>(),
  { emptyText: 'Нічого не знайдено' }
)

const emit = defineEmits<{
  retry: []
}>()
</script>

<template>
  <div class="state">
    <div v-if="error" class="state__box">
      <p class="state__message state__message--error">{{ error }}</p>
      <BaseButton variant="secondary" @click="emit('retry')">Спробувати ще раз</BaseButton>
    </div>
    <div v-else-if="loading" class="state__box">
      <BaseSpinner />
    </div>
    <div v-else-if="empty" class="state__box">
      <slot name="empty">
        <p class="state__message">{{ emptyText }}</p>
      </slot>
    </div>
    <slot v-else />
  </div>
</template>

<style scoped lang="scss">
.state {
  width: 100%;

  &__box {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 16px;
    padding: 48px 16px;
    text-align: center;
  }

  &__message {
    margin: 0;
    color: var(--color-muted);

    &--error {
      color: var(--color-danger);
      font-weight: 600;
    }
  }
}
</style>
