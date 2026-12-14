import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { backendHttp, saveAccessToken } from '../api/http'

export interface AuthUser { id: number; name: string; email: string; role: 'TRAVELER' | 'ADMIN' }
interface AuthResponse { user: AuthUser; accessToken: string }

function readUser(): AuthUser | null {
  try {
    const value = localStorage.getItem('camtrip_user')
    return value ? JSON.parse(value) as AuthUser : null
  } catch { return null }
}

export const useAuthStore = defineStore('auth', () => {
  const user = ref<AuthUser | null>(readUser())
  const token = ref(localStorage.getItem('camtrip_access_token'))
  const isAuthenticated = computed(() => Boolean(token.value && user.value))

  async function authenticate(path: 'login' | 'register', data: Record<string, string>) {
    const result = await backendHttp.post<AuthResponse>(`/auth/${path}`, data)
    user.value = result.user
    token.value = result.accessToken
    localStorage.setItem('camtrip_user', JSON.stringify(result.user))
    saveAccessToken(result.accessToken)
  }
  function login(email: string, password: string) { return authenticate('login', { email, password }) }
  function register(name: string, email: string, password: string) { return authenticate('register', { name, email, password }) }
  function logout() {
    user.value = null
    token.value = null
    localStorage.removeItem('camtrip_user')
    saveAccessToken(null)
  }
  return { user, token, isAuthenticated, login, register, logout }
})
