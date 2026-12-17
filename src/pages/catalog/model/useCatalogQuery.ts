import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { isProductSort } from '@/entities/product'
import type { ProductListParams, ProductSort } from '@/entities/product'
import { PAGE_SIZE } from '@/shared/config'

interface CatalogState {
  q: string
  category: string
  sort: ProductSort
  page: number
}

function readText(value: unknown): string {
  return typeof value === 'string' ? value : ''
}

function buildQuery(state: CatalogState): Record<string, string> {
  const query: Record<string, string> = {}
  if (state.q !== '') {
    query.q = state.q
  }
  if (state.category !== '') {
    query.category = state.category
  }
  if (state.sort !== 'default') {
    query.sort = state.sort
  }
  if (state.page > 1) {
    query.page = String(state.page)
  }
  return query
}

export function useCatalogQuery() {
  const route = useRoute()
  const router = useRouter()

  const search = ref('')
  const category = ref('')
  const sort = ref<ProductSort>('default')
  const page = ref(1)

  function readRoute() {
    search.value = readText(route.query.q)
    category.value = readText(route.query.category)
    const sortValue = readText(route.query.sort)
    sort.value = isProductSort(sortValue) ? sortValue : 'default'
    const pageValue = Number(readText(route.query.page))
    page.value = Number.isInteger(pageValue) && pageValue > 0 ? pageValue : 1
  }

  readRoute()

  watch(
    () => route.query,
    () => {
      if (route.name === 'catalog') {
        readRoute()
      }
    }
  )

  function update(changes: Partial<CatalogState>) {
    const next: CatalogState = {
      q: changes.q ?? search.value,
      category: changes.category ?? category.value,
      sort: changes.sort ?? sort.value,
      page: changes.page ?? 1
    }
    router.push({ name: 'catalog', query: buildQuery(next) })
  }

  function setSearch(value: string) {
    update({ q: value, category: value === '' ? category.value : '' })
  }

  function setCategory(value: string) {
    update({ category: value, q: '' })
  }

  function setSort(value: ProductSort) {
    update({ sort: value })
  }

  function setPage(value: number) {
    update({ page: value })
  }

  function reset() {
    router.push({ name: 'catalog' })
  }

  const hasFilters = computed(
    () => search.value !== '' || category.value !== '' || sort.value !== 'default' || page.value > 1
  )

  const listParams = computed<ProductListParams>(() => ({
    query: search.value,
    category: category.value,
    sort: sort.value,
    page: page.value,
    pageSize: PAGE_SIZE
  }))

  return { search, category, sort, page, hasFilters, listParams, setSearch, setCategory, setSort, setPage, reset }
}
