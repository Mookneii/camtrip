import { backendHttp } from './http'

export interface TripItem {
  id: number
  tripId: number
  placeId: number
  visitDate: string
  visitOrder: number
  estimatedCost: number
  notes: string | null
}

export type CreateTripItemInput = Omit<TripItem, 'id'>

export function getTripItemsByTripId(tripId: number): Promise<TripItem[]> {
  return backendHttp.get<TripItem[]>(`/trips/${tripId}/items`)
}

export function createTripItem(data: CreateTripItemInput): Promise<TripItem> {
  const { tripId, ...item } = data
  return backendHttp.post<TripItem>(`/trips/${tripId}/items`, item)
}

export function deleteTripItem(id: number): Promise<{ deleted: boolean }> {
  return backendHttp.delete<{ deleted: boolean }>(`/trip-items/${id}`)
}
