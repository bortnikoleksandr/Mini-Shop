import type { ProductSort } from './types'

export interface SortOption {
  value: ProductSort
  label: string
}

export const PRODUCT_SORT_OPTIONS: SortOption[] = [
  { value: 'default', label: 'За замовчуванням' },
  { value: 'price-asc', label: 'Спершу дешевші' },
  { value: 'price-desc', label: 'Спершу дорожчі' },
  { value: 'rating-desc', label: 'За рейтингом' },
  { value: 'title-asc', label: 'За назвою' }
]

export function isProductSort(value: string): value is ProductSort {
  return PRODUCT_SORT_OPTIONS.some((option) => option.value === value)
}
