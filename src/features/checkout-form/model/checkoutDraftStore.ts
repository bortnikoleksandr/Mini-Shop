import { ref } from 'vue'
import { defineStore } from 'pinia'

export interface CheckoutFields {
  name: string
  email: string
  phone: string
  address: string
}

function createEmptyFields(): CheckoutFields {
  return { name: '', email: '', phone: '', address: '' }
}

export const useCheckoutDraftStore = defineStore(
  'checkout-draft',
  () => {
    const fields = ref<CheckoutFields>(createEmptyFields())

    function save(values: CheckoutFields) {
      fields.value = { ...values }
    }

    function reset() {
      fields.value = createEmptyFields()
    }

    return { fields, save, reset }
  },
  { persist: true }
)
