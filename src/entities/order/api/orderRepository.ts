import { http } from '@/shared/api'
import type { OrderConfirmation, OrderLine } from '../model/types'
import type { CartResponseDto } from './orderDto'
import { mapConfirmation, mapLinesToRequest } from './orderMapper'

export const orderRepository = {
  async create(lines: OrderLine[]): Promise<OrderConfirmation> {
    const dto = await http.post<CartResponseDto>('/carts/add', mapLinesToRequest(lines))
    return mapConfirmation(dto)
  }
}
