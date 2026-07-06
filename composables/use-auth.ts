import { storeToRefs } from 'pinia'
import { useAuthStore } from '@/stores/auth.store'

/**
 * The single surface components use for auth: reactive session state plus thin
 * wrappers over `AuthService` (provided per-request by the container plugin).
 * Components never import the service, store internals, or infrastructure.
 */
export function useAuth() {
  const store = useAuthStore()
  const { user, status, isAuthenticated } = storeToRefs(store)
  const { $authService } = useNuxtApp()

  return {
    // state (readonly refs)
    user,
    status,
    isAuthenticated,
    // actions
    requestOtp: (email: string) => $authService.requestOtp(email),
    verifyOtp: (email: string, code: string) => $authService.verifyOtp(email, code),
    loadCurrentUser: () => $authService.loadCurrentUser(),
    logout: () => $authService.logout(),
  }
}
