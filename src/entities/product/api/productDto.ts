export interface ReviewDto {
  rating: number
  comment: string
  date: string
  reviewerName: string
  reviewerEmail: string
}

export interface ProductDto {
  id: number
  title: string
  description: string
  category: string
  price: number
  discountPercentage: number
  rating: number
  stock: number
  tags?: string[]
  brand?: string
  sku?: string
  warrantyInformation?: string
  shippingInformation?: string
  availabilityStatus?: string
  returnPolicy?: string
  reviews?: ReviewDto[]
  thumbnail: string
  images?: string[]
}

export interface ProductListDto {
  products: ProductDto[]
  total: number
  skip: number
  limit: number
}
