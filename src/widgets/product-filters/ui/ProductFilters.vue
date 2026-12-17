<script setup lang="ts">
import { useCategories } from '@/entities/category'
import type { ProductSort } from '@/entities/product'
import { CategorySelect } from '@/features/filter-by-category'
import { SearchInput } from '@/features/search-products'
import { SortSelect } from '@/features/sort-products'
import { BaseButton } from '@/shared/ui'

defineProps<{
  search: string
  category: string
  sort: ProductSort
  hasFilters: boolean
}>()

const emit = defineEmits<{
  'update:search': [value: string]
  'update:category': [value: string]
  'update:sort': [value: ProductSort]
  reset: []
}>()

const { categories } = useCategories()
</script>

<template>
  <div class="filters">
    <SearchInput :model-value="search" @update:model-value="emit('update:search', $event)" />
    <CategorySelect
      :model-value="category"
      :categories="categories"
      @update:model-value="emit('update:category', $event)"
    />
    <SortSelect :model-value="sort" @update:model-value="emit('update:sort', $event)" />
    <BaseButton variant="secondary" :disabled="!hasFilters" @click="emit('reset')">Скинути</BaseButton>
  </div>
</template>

<style scoped lang="scss">
.filters {
  display: grid;
  grid-template-columns: 2fr 1.5fr 1.5fr auto;
  align-items: end;
  gap: 16px;
  margin-bottom: 24px;
}

@media (max-width: 800px) {
  .filters {
    grid-template-columns: 1fr;
  }
}
</style>
