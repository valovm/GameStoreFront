import type { Session } from '../models/session'
import type { User } from '../models/user'

/**
 * Port describing everything the app needs from the auth backend, expressed
 * purely in domain terms. Implementations live in infrastructure and are the
 * only place that knows about HTTP, URLs and DTOs. All methods reject with an
 * {@link import('../errors/auth-error').AuthError} on failure.
 */
export interface AuthGateway {
  /** Request a one-time code to be emailed to `email`. */
  requestOtp(email: string): Promise<void>

  /** Exchange an email + code for an authenticated session. */
  verifyOtp(email: string, code: string): Promise<Session>

  /** Load the user owning the currently configured bearer token. */
  fetchCurrentUser(): Promise<User>
}
