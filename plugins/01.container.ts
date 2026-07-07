import { createHttpClient } from '@/infrastructure/api/http-client'
import { HttpAuthGateway } from '@/infrastructure/api/http-auth-gateway'
import { HttpPaymentGateway } from '@/infrastructure/api/http-payment-gateway'
import { LocalSessionStorage } from '@/infrastructure/storage/local-session-storage'
import { AuthService } from '@/application/services/auth.service'
import { OtpCooldownService } from '@/application/services/otp-cooldown.service'
import { PaymentService } from '@/application/services/payment.service'
import { useAuthStore } from '@/stores/auth.store'

/**
 * Composition root as a Nuxt plugin. Runs once per request (per Nuxt app
 * instance), so services are NEVER shared between users on the server — no
 * cross-request token/axios leakage. Services are exposed via `nuxtApp.provide`
 * and consumed through `useAuth()` / `useNuxtApp()`.
 */
export default defineNuxtPlugin((nuxtApp) => {
  const config = useRuntimeConfig()
  const store = useAuthStore()
  const storage = new LocalSessionStorage()

  const httpClient = createHttpClient({
    // Server talks to the backend directly; client goes through the dev proxy.
    baseURL: import.meta.server ? config.apiInternalBase : config.public.apiBase,
    getToken: () => store.token,
    // A 401 means the token is dead — drop the session so the guard bounces
    // the user back to /login.
    onUnauthorized: () => authService.logout(),
  })

  const gateway = new HttpAuthGateway(httpClient)
  const authService = new AuthService(gateway, storage, store)
  const otpCooldown = new OtpCooldownService()
  const paymentService = new PaymentService(new HttpPaymentGateway(httpClient))

  nuxtApp.provide('authService', authService)
  nuxtApp.provide('otpCooldown', otpCooldown)
  nuxtApp.provide('paymentService', paymentService)
})

declare module '#app' {
  interface NuxtApp {
    $authService: AuthService
    $otpCooldown: OtpCooldownService
    $paymentService: PaymentService
  }
}

declare module 'vue' {
  interface ComponentCustomProperties {
    $authService: AuthService
    $otpCooldown: OtpCooldownService
    $paymentService: PaymentService
  }
}
