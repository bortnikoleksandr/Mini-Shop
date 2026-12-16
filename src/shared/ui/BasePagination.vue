<script setup lang="ts">
import BaseButton from './BaseButton.vue'

defineProps<{
  page: number
  totalPages: number
}>()

const emit = defineEmits<{
  'update:page': [value: number]
}>()
</script>

<template>
  <nav v-if="totalPages > 1" class="pagination" aria-label="Сторінки">
    <BaseButton variant="secondary" :disabled="page <= 1" @click="emit('update:page', page - 1)">Назад</BaseButton>
    <span class="pagination__info">{{ page }} з {{ totalPages }}</span>
    <BaseButton variant="secondary" :disabled="page >= totalPages" @click="emit('update:page', page + 1)">
      Далі
    </BaseButton>
  </nav>
</template>

<style scoped lang="scss">
.pagination {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  margin-top: 24px;

  &__info {
    font-weight: 600;
  }
}
</style>
