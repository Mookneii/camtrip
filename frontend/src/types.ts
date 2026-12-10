
export interface Destination {
  id: number
  categoryId: number
  name: string
  province: string
  description: string
  estimatedCost: number
  imageUrl: string
  category?: {
    id: number
    name: string
    description: string
  }
}
