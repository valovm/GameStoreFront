import { useAuthStore } from '@/stores/auth.store'

/**
 * Route guard replacing the old `router.beforeEach`. The session is client-only
 * (localStorage), so the server can't determine auth state — enforcement runs
 * on the client, after the session bootstrap plugin has resolved.
 *
 * Pages declare intent via `definePageMeta({ requiresAuth })` / `{ guestOnly }`.
 */
export default defineNuxtRouteMiddleware((to) => {
  if (import.meta.server) return

  const store = useAuthStore()
  const authed = store.isAuthenticated

  if (to.meta.requiresAuth && !authed) {
    return navigateTo('/login')
  }
  if (to.meta.guestOnly && authed) {
    return navigateTo('/play')
  }
})
