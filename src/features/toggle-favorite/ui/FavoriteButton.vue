<script setup lang="ts">
import { computed } from 'vue'
import { useFavoriteStore } from '@/entities/favorite'
import { useToast } from '@/shared/lib'
import { BaseButton } from '@/shared/ui'

const props = defineProps<{
  productId: number
}>()

const store = useFavoriteStore()
const toast = useToast()

const isFavorite = computed(() => store.has(props.productId))

function onToggle() {
  const wasFavorite = isFavorite.value
  store.toggle(props.productId)
  toast.info(wasFavorite ? 'Видалено з обраного' : 'Додано в обране')
}
</script>

<template>
  <BaseButton
    variant="secondary"
    :aria-pressed="isFavorite"
    :aria-label="isFavorite ? 'Прибрати з обраного' : 'Додати в обране'"
    @click="onToggle"
  >
    {{ isFavorite ? '♥' : '♡' }}
  </BaseButton>
</template>
