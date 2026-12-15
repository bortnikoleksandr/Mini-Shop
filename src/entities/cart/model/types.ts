export interface CartItem {
  productId: number
  title: string
  price: number
  thumbnail: string
  quantity: number
}

export interface CartProductInput {
  id: number
  title: string
  price: number
  thumbnail: string
}
