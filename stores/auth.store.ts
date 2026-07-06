import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import type { User } from '@/domain/models/user'
import type { AuthStatus } from '@/application/services/auth.service'

/**
 * Thin reactive session state. Holds no logic and makes no HTTP calls — the
 * `AuthService` drives it. The store instance structurally satisfies the
 * service's `AuthState` port (token + setters), so it can be injected directly.
 */
export const useAuthStore = defineStore('auth', () => {
  const token = ref<string | null>(null)
  const user = ref<User | null>(null)
  const status = ref<AuthStatus>('idle')

  const isAuthenticated = computed(() => token.value !== null)

  function setToken(value: string | null): void {
    token.value = value
  }
  function setUser(value: User | null): void {
    user.value = value
  }
  function setStatus(value: AuthStatus): void {
    status.value = value
  }
  function reset(): void {
    token.value = null
    user.value = null
    status.value = 'idle'
  }

  return { token, user, status, isAuthenticated, setToken, setUser, setStatus, reset }
})
