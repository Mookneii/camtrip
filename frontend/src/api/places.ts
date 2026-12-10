
import { backendHttp } from './http'
import type { Destination } from '../types'

export function getPlaces(): Promise<Destination[]> {
  return backendHttp.get<Destination[]>('/places')
}

export function getPlaceById(id: number): Promise<Destination> {
  return backendHttp.get<Destination>(`/places/${id}`)
}

export function createPlace(data: Omit<Destination, 'id'>): Promise<Destination> {
  return Promise.reject(new Error('Place writes require the future ADMIN authorization API.'))
}
