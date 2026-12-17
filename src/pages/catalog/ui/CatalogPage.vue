<script setup lang="ts">
import { useProducts } from '@/entities/product'
import { ProductFilters } from '@/widgets/product-filters'
import { ProductList } from '@/widgets/product-list'
import { useCatalogQuery } from '../model/useCatalogQuery'

const query = useCatalogQuery()
const { items, total, totalPages, isEmpty, loading, error, reload } = useProducts(query.listParams)
</script>

<template>
  <div class="catalog">
    <div class="catalog__head">
      <h1 class="catalog__title">Каталог товарів</h1>
      <p v-if="!loading && !error" class="catalog__count">Знайдено: {{ total }}</p>
    </div>
    <ProductFilters
      :search="query.search.value"
      :category="query.category.value"
      :sort="query.sort.value"
      :has-filters="query.hasFilters.value"
      @update:search="query.setSearch"
      @update:category="query.setCategory"
      @update:sort="query.setSort"
      @reset="query.reset"
    />
    <ProductList
      :products="items"
      :loading="loading"
      :error="error"
      :empty="isEmpty"
      :page="query.page.value"
      :total-pages="totalPages"
      @retry="reload"
      @update:page="query.setPage"
    />
  </div>
</template>

<style scoped lang="scss">
.catalog {
  &__head {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 8px;
    margin-bottom: 16px;
  }

  &__title {
    margin: 0;
  }

  &__count {
    margin: 0;
    color: var(--color-muted);
  }
}
</style>
