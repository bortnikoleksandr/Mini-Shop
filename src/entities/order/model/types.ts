export interface OrderLine {
  productId: number
  title: string
  price: number
  quantity: number
}

export interface Customer {
  name: string
  email: string
  phone: string
  address: string
}

export interface Order {
  id: string
  remoteId: number
  createdAt: string
  customer: Customer
  lines: OrderLine[]
  total: number
}

export interface OrderConfirmation {
  remoteId: number
}
