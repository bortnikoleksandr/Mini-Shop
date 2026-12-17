<script setup lang="ts">
import { computed } from 'vue'
import { ProductRating, useLocalReviewStore } from '@/entities/product'
import type { Review } from '@/entities/product'
import { ReviewForm } from '@/features/add-review'
import { formatDate } from '@/shared/lib'
import { BaseCard } from '@/shared/ui'

const props = defineProps<{
  productId: number
  serverReviews: Review[]
}>()

const localStore = useLocalReviewStore()

const allReviews = computed(() => {
  const merged = [...localStore.getFor(props.productId), ...props.serverReviews]
  return merged.sort((first, second) => new Date(second.date).getTime() - new Date(first.date).getTime())
})
</script>

<template>
  <BaseCard :title="`Відгуки (${allReviews.length})`">
    <p v-if="allReviews.length === 0" class="reviews__empty">Відгуків ще немає</p>
    <TransitionGroup v-else name="review" tag="ul" class="reviews__list">
      <li v-for="review in allReviews" :key="review.id" class="reviews__item">
        <div class="reviews__top">
          <strong>{{ review.author }}</strong>
          <ProductRating :rating="review.rating" />
          <span class="reviews__date">{{ formatDate(review.date) }}</span>
        </div>
        <p class="reviews__text">{{ review.comment }}</p>
      </li>
    </TransitionGroup>
    <template #footer>
      <ReviewForm :product-id="productId" />
    </template>
  </BaseCard>
</template>

<style scoped lang="scss">
.reviews {
  &__empty {
    margin: 0;
    color: var(--color-muted);
  }

  &__list {
    list-style: none;
    margin: 0;
    padding: 0;
  }

  &__item {
    padding: 12px 0;
    border-bottom: 1px solid var(--color-border);
  }

  &__top {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 12px;
  }

  &__date {
    color: var(--color-muted);
    font-size: 13px;
  }

  &__text {
    margin: 6px 0 0;
  }
}

.review-enter-active {
  transition: all 0.3s;
}

.review-enter-from {
  opacity: 0;
  transform: translateY(-10px);
}
</style>
