import { http } from '@/shared/api'
import type { QueryParams } from '@/shared/api'
import type { Product, ProductListParams, ProductPage, ProductSort } from '../model/types'
import type { ProductDto, ProductListDto } from './productDto'
import { mapProduct } from './productMapper'

const cache = new Map<number, Product>()

function getSortQuery(sort: ProductSort): QueryParams {
  if (sort === 'price-asc') {
    return { sortBy: 'price', order: 'asc' }
  }
  if (sort === 'price-desc') {
    return { sortBy: 'price', order: 'desc' }
  }
  if (sort === 'rating-desc') {
    return { sortBy: 'rating', order: 'desc' }
  }
  if (sort === 'title-asc') {
    return { sortBy: 'title', order: 'asc' }
  }
  return {}
}

function getListPath(params: ProductListParams): string {
  if (params.query !== '') {
    return '/products/search'
  }
  if (params.category !== '') {
    return `/products/category/${encodeURIComponent(params.category)}`
  }
  return '/products'
}

async function getList(params: ProductListParams): Promise<ProductPage> {
  const query: QueryParams = {
    limit: params.pageSize,
    skip: (params.page - 1) * params.pageSize,
    ...getSortQuery(params.sort)
  }
  if (params.query !== '') {
    query.q = params.query
  }
  const dto = await http.get<ProductListDto>(getListPath(params), query)
  const items = dto.products.map(mapProduct)
  items.forEach((item) => cache.set(item.id, item))
  return { items, total: dto.total }
}

async function getById(id: number): Promise<Product> {
  const cached = cache.get(id)
  if (cached && cached.reviews.length > 0) {
    return cached
  }
  const dto = await http.get<ProductDto>(`/products/${id}`)
  const product = mapProduct(dto)
  cache.set(id, product)
  return product
}

async function getByIds(ids: number[]): Promise<Product[]> {
  return Promise.all(ids.map((id) => getById(id)))
}

function prefetch(id: number) {
  const cached = cache.get(id)
  if (cached && cached.reviews.length > 0) {
    return
  }
  getById(id).catch(() => undefined)
}

export const productRepository = {
  getList,
  getById,
  getByIds,
  prefetch
}
