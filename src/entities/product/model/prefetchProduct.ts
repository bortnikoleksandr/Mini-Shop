import { productRepository } from '../api/productRepository'

export function prefetchProduct(id: number) {
  productRepository.prefetch(id)
}
