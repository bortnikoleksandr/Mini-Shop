<script setup lang="ts">
import { BaseButton, BaseInput, BaseSelect, BaseTextarea } from '@/shared/ui'
import { useReviewForm } from '../model/useReviewForm'

const props = defineProps<{
  productId: number
}>()

const emit = defineEmits<{
  added: []
}>()

const ratingOptions = [
  { value: '5', label: '5 - чудово' },
  { value: '4', label: '4 - добре' },
  { value: '3', label: '3 - нормально' },
  { value: '2', label: '2 - погано' },
  { value: '1', label: '1 - жахливо' }
]

const { values, form, submit } = useReviewForm(
  () => props.productId,
  () => emit('added')
)
</script>

<template>
  <form class="review-form" novalidate @submit.prevent="submit">
    <BaseInput v-model="values.author" label="Ваше імʼя" :error="form.errorOf('author')" @blur="form.touch('author')" />
    <BaseSelect v-model="values.rating" label="Оцінка" :options="ratingOptions" />
    <BaseTextarea
      v-model="values.comment"
      label="Відгук"
      :rows="3"
      :error="form.errorOf('comment')"
      @blur="form.touch('comment')"
    />
    <BaseButton type="submit" :disabled="!form.isValid.value">Додати відгук</BaseButton>
  </form>
</template>

<style scoped lang="scss">
.review-form {
  display: flex;
  flex-direction: column;
  gap: 14px;
  max-width: 520px;
}
</style>
