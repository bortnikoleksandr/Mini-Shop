export type Rule = (value: string) => string

export function required(message: string): Rule {
  return (value) => (value.trim() === '' ? message : '')
}

export function minLength(length: number, message: string): Rule {
  return (value) => (value.trim().length < length ? message : '')
}

export function maxLength(length: number, message: string): Rule {
  return (value) => (value.trim().length > length ? message : '')
}

export function email(message: string): Rule {
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return (value) => (pattern.test(value.trim()) ? '' : message)
}

export function phone(message: string): Rule {
  const pattern = /^\+?[0-9\s()-]{10,18}$/
  return (value) => (pattern.test(value.trim()) ? '' : message)
}
