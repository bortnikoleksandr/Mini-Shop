export interface CreateCartRequestDto {
  userId: number
  products: Array<{ id: number; quantity: number }>
}

export interface CartResponseDto {
  id: number
  total: number
  totalProducts: number
  totalQuantity: number
}
