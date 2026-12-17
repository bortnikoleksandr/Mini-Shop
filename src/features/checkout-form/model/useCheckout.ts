import { reactive, watch } from 'vue'
import { useCartStore } from '@/entities/cart'
import { orderRepository, useOrderStore } from '@/entities/order'
import type { Order, OrderLine } from '@/entities/order'
import { email, minLength, phone, required, useFormValidation, useMutation, useToast } from '@/shared/lib'
import { useCheckoutDraftStore } from './checkoutDraftStore'

export function useCheckout(onSuccess: (orderId: string) => void) {
  const draft = useCheckoutDraftStore()
  const cart = useCartStore()
  const orders = useOrderStore()
  const toast = useToast()

  const values = reactive({
    name: draft.fields.name,
    email: draft.fields.email,
    phone: draft.fields.phone,
    address: draft.fields.address
  })

  const form = useFormValidation(values, {
    name: [required('Вкажіть імʼя'), minLength(2, 'Імʼя має містити щонайменше 2 символи')],
    email: [required('Вкажіть email'), email('Некоректний email')],
    phone: [required('Вкажіть телефон'), phone('Некоректний номер телефону')],
    address: [required('Вкажіть адресу'), minLength(10, 'Адреса має містити щонайменше 10 символів')]
  })

  const mutation = useMutation((lines: OrderLine[]) => orderRepository.create(lines))

  watch(
    values,
    () => {
      draft.save({ ...values })
    },
    { deep: true }
  )

  async function submit() {
    if (!form.validateAll() || mutation.pending.value) {
      return
    }

    const lines: OrderLine[] = cart.items.map((item) => ({
      productId: item.productId,
      title: item.title,
      price: item.price,
      quantity: item.quantity
    }))

    const confirmation = await mutation.execute(lines)
    if (!confirmation) {
      toast.error('Не вдалося оформити замовлення')
      return
    }

    const order: Order = {
      id: `ORD-${Date.now().toString(36).toUpperCase()}`,
      remoteId: confirmation.remoteId,
      createdAt: new Date().toISOString(),
      customer: { ...values },
      lines,
      total: cart.totalPrice
    }

    orders.add(order)
    cart.clear()
    draft.reset()
    values.name = ''
    values.email = ''
    values.phone = ''
    values.address = ''
    form.reset()
    toast.success('Замовлення оформлено')
    onSuccess(order.id)
  }

  return {
    values,
    form,
    submit,
    pending: mutation.pending,
    error: mutation.error
  }
}
