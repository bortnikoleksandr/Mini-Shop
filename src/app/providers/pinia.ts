import { createPinia } from 'pinia'
import { persistPlugin } from '@/shared/lib'

export const pinia = createPinia()
pinia.use(persistPlugin)
