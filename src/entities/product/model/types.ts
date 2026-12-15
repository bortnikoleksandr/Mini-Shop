export interface Review {
  id: string
  author: string
  rating: number
  comment: string
  date: string
}

export interface Product {
  id: number
  title: string
  description: string
  category: string
  brand: string
  price: number
  oldPrice: number
  discount: number
  rating: number
  stock: number
  inStock: boolean
  thumbnail: string
  images: string[]
  tags: string[]
  sku: string
  warranty: string
  shipping: string
  returnPolicy: string
  reviews: Review[]
}

export type ProductSort = 'default' | 'price-asc' | 'price-desc' | 'rating-desc' | 'title-asc'

export interface ProductListParams {
  query: string
  category: string
  sort: ProductSort
  page: number
  pageSize: number
}

export interface ProductPage {
  items: Product[]
  total: number
}
