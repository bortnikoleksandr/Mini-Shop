import type { OrderConfirmation, OrderLine } from '../model/types'
import type { CartResponseDto, CreateCartRequestDto } from './orderDto'

export function mapLinesToRequest(lines: OrderLine[]): CreateCartRequestDto {
  return {
    userId: 1,
    products: lines.map((line) => ({ id: line.productId, quantity: line.quantity }))
  }
}

export function mapConfirmation(dto: CartResponseDto): OrderConfirmation {
  return { remoteId: dto.id }
}
