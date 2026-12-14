
import { backendHttp } from './http'

export interface Trip {
  id: number
  userId: number
  title: string
  startDate: string
  endDate: string
  budget: number
  createdAt: string
}

export type CreateTripInput = Pick<Trip, 'title' | 'startDate' | 'endDate' | 'budget'>

export function getTrips(): Promise<Trip[]> {
  return backendHttp.get<Trip[]>('/trips')
}

export function getTripById(id: number): Promise<Trip> {
  return backendHttp.get<Trip>(`/trips/${id}`)
}

export function createTrip(data: CreateTripInput): Promise<Trip> {
  return backendHttp.post<Trip>('/trips', data)
}
