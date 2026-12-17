<script setup lang="ts">
import { BaseButton, BaseInput, BaseTextarea } from '@/shared/ui'
import { useCheckout } from '../model/useCheckout'

const emit = defineEmits<{
  success: [orderId: string]
}>()

const { values, form, submit, pending, error } = useCheckout((orderId) => emit('success', orderId))
</script>

<template>
  <form class="checkout-form" novalidate @submit.prevent="submit">
    <BaseInput
      v-model="values.name"
      label="Імʼя та прізвище"
      :error="form.errorOf('name')"
      @blur="form.touch('name')"
    />
    <BaseInput
      v-model="values.email"
      label="Email"
      type="email"
      :error="form.errorOf('email')"
      @blur="form.touch('email')"
    />
    <BaseInput
      v-model="values.phone"
      label="Телефон"
      type="tel"
      placeholder="+380501234567"
      :error="form.errorOf('phone')"
      @blur="form.touch('phone')"
    />
    <BaseTextarea
      v-model="values.address"
      label="Адреса доставки"
      :rows="3"
      :error="form.errorOf('address')"
      @blur="form.touch('address')"
    />
    <div v-if="error" class="checkout-form__error">
      <p>{{ error }}</p>
      <BaseButton variant="secondary" :loading="pending" @click="submit">Спробувати ще раз</BaseButton>
    </div>
    <BaseButton type="submit" block :loading="pending" :disabled="!form.isValid.value">Підтвердити замовлення</BaseButton>
  </form>
</template>

<style scoped lang="scss">
.checkout-form {
  display: flex;
  flex-direction: column;
  gap: 16px;

  &__error {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
    padding: 12px;
    border: 1px solid var(--color-danger);
    border-radius: var(--radius-small);
    color: var(--color-danger);

    p {
      margin: 0;
    }
  }
}
</style>
