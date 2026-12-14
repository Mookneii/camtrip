const BACKEND_API_BASE_URL = `${import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:3001'}/api`

export class ApiError extends Error {
  constructor(message: string, readonly status: number) { super(message); this.name = 'ApiError' }
}

export function saveAccessToken(token: string | null) {
  if (token) localStorage.setItem('camtrip_access_token', token)
  else localStorage.removeItem('camtrip_access_token')
}

async function request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const token = localStorage.getItem('camtrip_access_token')
  const response = await fetch(`${BACKEND_API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  })
  if (!response.ok) {
    let message = `Request failed (${response.status}).`
    try {
      const payload = await response.json() as { message?: string | string[] }
      if (payload.message) message = Array.isArray(payload.message) ? payload.message.join(' ') : payload.message
    } catch { /* keep the status based message */ }
    throw new ApiError(message, response.status)
  }
  if (response.status === 204) return undefined as T
  return response.json() as Promise<T>
}

export const backendHttp = {
  get<T>(endpoint: string): Promise<T> { return request<T>(endpoint) },
  post<T>(endpoint: string, data: unknown): Promise<T> { return request<T>(endpoint, { method: 'POST', body: JSON.stringify(data) }) },
  patch<T>(endpoint: string, data: unknown): Promise<T> { return request<T>(endpoint, { method: 'PATCH', body: JSON.stringify(data) }) },
  delete<T>(endpoint: string): Promise<T> { return request<T>(endpoint, { method: 'DELETE' }) },
}

// Compatibility name for older API modules; all requests now use the Nest API.
export const http = backendHttp
