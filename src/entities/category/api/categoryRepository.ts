import { http } from '@/shared/api'
import type { Category } from '../model/types'
import type { CategoryDto } from './categoryDto'
import { mapCategory } from './categoryMapper'

export const categoryRepository = {
  async getAll(): Promise<Category[]> {
    const list = await http.get<CategoryDto[]>('/products/categories')
    return list.map(mapCategory)
  }
}
