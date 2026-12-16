<script setup lang="ts">
import { useCartStore } from '@/entities/cart'
import type { CartProductInput } from '@/entities/cart'
import { useToast } from '@/shared/lib'
import { BaseButton } from '@/shared/ui'

const props = withDefaults(
  defineProps<{
    product: CartProductInput
    disabled?: boolean
    block?: boolean
  }>(),
  { disabled: false, block: false }
)

const emit = defineEmits<{
  added: [productId: number]
}>()

const cart = useCartStore()
const toast = useToast()

function onAdd() {
  cart.addProduct(props.product)
  toast.success('Товар додано в кошик')
  emit('added', props.product.id)
}
</script>

<template>
  <BaseButton :disabled="disabled" :block="block" @click="onAdd">До кошика</BaseButton>
</template>
