import { computed, reactive, watch } from 'vue'
import type { Rule } from './validators'

export function useFormValidation(values: Record<string, string>, rules: Record<string, Rule[]>) {
  const errors = reactive<Record<string, string>>({})
  const touched = reactive<Record<string, boolean>>({})
  const names = Object.keys(rules)

  function findError(name: string): string {
    const list = rules[name] ?? []
    const value = values[name] ?? ''
    for (const rule of list) {
      const message = rule(value)
      if (message !== '') {
        return message
      }
    }
    return ''
  }

  function checkField(name: string) {
    errors[name] = findError(name)
  }

  function touch(name: string) {
    touched[name] = true
    checkField(name)
  }

  function errorOf(name: string): string {
    return touched[name] ? (errors[name] ?? '') : ''
  }

  function validateAll(): boolean {
    let valid = true
    for (const name of names) {
      touched[name] = true
      checkField(name)
      if (errors[name] !== '') {
        valid = false
      }
    }
    return valid
  }

  function reset() {
    for (const name of names) {
      touched[name] = false
      errors[name] = ''
    }
  }

  const isValid = computed(() => names.every((name) => findError(name) === ''))

  watch(
    values,
    () => {
      for (const name of names) {
        if (touched[name]) {
          checkField(name)
        }
      }
    },
    { deep: true }
  )

  return { errorOf, touch, validateAll, reset, isValid }
}
