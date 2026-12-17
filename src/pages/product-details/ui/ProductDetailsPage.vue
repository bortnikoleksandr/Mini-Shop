<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import {
  ProductCard,
  ProductPrice,
  ProductRating,
  prefetchProduct,
  useProduct,
  useProducts
} from '@/entities/product'
import type { ProductListParams } from '@/entities/product'
import { AddToCartButton } from '@/features/add-to-cart'
import { FavoriteButton } from '@/features/toggle-favorite'
import { AsyncState, BaseBadge } from '@/shared/ui'
import { ProductReviews } from '@/widgets/product-reviews'

const route = useRoute()
const productId = computed(() => Number(route.params.id))

const { product, loading, error, reload } = useProduct(productId)

const imageIndex = ref(0)

watch(productId, () => {
  imageIndex.value = 0
})

watch(product, (value) => {
  if (value) {
    document.title = `${value.title} | Mini Shop`
  }
})

const mainImage = computed(() => product.value?.images[imageIndex.value] ?? '')

const relatedParams = computed<ProductListParams | null>(() => {
  if (!product.value) {
    return null
  }
  return { query: '', category: product.value.category, sort: 'rating-desc', page: 1, pageSize: 5 }
})

const related = useProducts(relatedParams)

const relatedItems = computed(() => related.items.value.filter((item) => item.id !== productId.value).slice(0, 4))
</script>

<template>
  <div class="details">
    <RouterLink class="details__back" :to="{ name: 'catalog' }">← До каталогу</RouterLink>
    <AsyncState :loading="loading" :error="error" :empty="false" @retry="reload">
      <template v-if="product">
        <div class="details__main">
          <div class="details__gallery">
            <img class="details__image" :src="mainImage" :alt="product.title" />
            <div class="details__thumbs">
              <button
                v-for="(image, index) in product.images"
                :key="image"
                class="details__thumb"
                :class="{ 'details__thumb--active': index === imageIndex }"
                type="button"
                @click="imageIndex = index"
              >
                <img :src="image" :alt="`${product.title} ${index + 1}`" />
              </button>
            </div>
          </div>
          <div class="details__info">
            <p class="details__category">{{ product.category }} {{ product.brand ? `| ${product.brand}` : '' }}</p>
            <h1 class="details__title">{{ product.title }}</h1>
            <ProductRating :rating="product.rating" :count="product.reviews.length" />
            <ProductPrice :price="product.price" :old-price="product.oldPrice" :discount="product.discount" />
            <BaseBadge :tone="product.inStock ? 'success' : 'danger'">
              {{ product.inStock ? `В наявності: ${product.stock}` : 'Немає в наявності' }}
            </BaseBadge>
            <p class="details__description">{{ product.description }}</p>
            <div class="details__tags">
              <BaseBadge v-for="tag in product.tags" :key="tag">{{ tag }}</BaseBadge>
            </div>
            <div class="details__actions">
              <AddToCartButton :product="product" :disabled="!product.inStock" />
              <FavoriteButton :product-id="product.id" />
            </div>
            <dl class="details__facts">
              <dt>Артикул</dt>
              <dd>{{ product.sku }}</dd>
              <dt>Гарантія</dt>
              <dd>{{ product.warranty }}</dd>
              <dt>Доставка</dt>
              <dd>{{ product.shipping }}</dd>
              <dt>Повернення</dt>
              <dd>{{ product.returnPolicy }}</dd>
            </dl>
          </div>
        </div>
        <ProductReviews :product-id="product.id" :server-reviews="product.reviews" />
        <section v-if="relatedItems.length > 0" class="details__related">
          <h2>Схожі товари</h2>
          <div class="details__related-list">
            <ProductCard v-for="item in relatedItems" :key="item.id" :product="item" @hover="prefetchProduct" />
          </div>
        </section>
      </template>
    </AsyncState>
  </div>
</template>

<style scoped lang="scss">
.details {
  display: flex;
  flex-direction: column;
  gap: 24px;

  &__back {
    color: var(--color-primary);
    font-weight: 600;
    text-decoration: none;
  }

  &__main {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 32px;
  }

  &__image {
    width: 100%;
    aspect-ratio: 1 / 1;
    object-fit: contain;
    background: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: var(--radius);
  }

  &__thumbs {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 12px;
  }

  &__thumb {
    width: 64px;
    height: 64px;
    padding: 2px;
    background: var(--color-surface);
    border: 2px solid var(--color-border);
    border-radius: var(--radius-small);
    cursor: pointer;

    img {
      width: 100%;
      height: 100%;
      object-fit: contain;
    }

    &--active {
      border-color: var(--color-primary);
    }
  }

  &__info {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }

  &__category {
    margin: 0;
    text-transform: uppercase;
    font-size: 12px;
    color: var(--color-muted);
  }

  &__title {
    margin: 0;
  }

  &__description {
    margin: 0;
  }

  &__tags,
  &__actions {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  &__facts {
    display: grid;
    grid-template-columns: auto 1fr;
    gap: 6px 16px;
    margin: 8px 0 0;

    dt {
      color: var(--color-muted);
    }

    dd {
      margin: 0;
    }
  }

  &__related-list {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 16px;
  }
}

@media (max-width: 800px) {
  .details {
    &__main {
      grid-template-columns: 1fr;
    }
  }
}
</style>
