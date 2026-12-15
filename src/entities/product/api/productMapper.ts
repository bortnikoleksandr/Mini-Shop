import type { Product, Review } from '../model/types'
import type { ProductDto, ReviewDto } from './productDto'

function roundMoney(value: number): number {
  return Math.round(value * 100) / 100
}

function mapReview(productId: number, dto: ReviewDto, index: number): Review {
  return {
    id: `server-${productId}-${index}`,
    author: dto.reviewerName,
    rating: dto.rating,
    comment: dto.comment,
    date: dto.date
  }
}

export function mapProduct(dto: ProductDto): Product {
  const discount = dto.discountPercentage ?? 0
  const finalPrice = roundMoney(dto.price * (1 - discount / 100))
  const reviews = (dto.reviews ?? []).map((review, index) => mapReview(dto.id, review, index))

  return {
    id: dto.id,
    title: dto.title,
    description: dto.description,
    category: dto.category,
    brand: dto.brand ?? '',
    price: finalPrice,
    oldPrice: dto.price,
    discount: Math.round(discount),
    rating: dto.rating,
    stock: dto.stock,
    inStock: dto.stock > 0,
    thumbnail: dto.thumbnail,
    images: dto.images && dto.images.length > 0 ? dto.images : [dto.thumbnail],
    tags: dto.tags ?? [],
    sku: dto.sku ?? '',
    warranty: dto.warrantyInformation ?? '',
    shipping: dto.shippingInformation ?? '',
    returnPolicy: dto.returnPolicy ?? '',
    reviews
  }
}
