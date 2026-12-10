
import { backendHttp } from './http'

export interface Category {
  id: number
  name: string
  description: string
}

export function getCategories(): Promise<Category[]> {
  return backendHttp.get<Category[]>('/categories')
}

export function getCategoryById(id: number): Promise<Category> {
  return backendHttp.get<Category>(`/categories/${id}`)
}
