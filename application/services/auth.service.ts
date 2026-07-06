import type { AuthGateway } from '@/domain/ports/auth-gateway'
import type { SessionStorage } from '@/domain/ports/session-storage'
import type { User } from '@/domain/models/user'

export type AuthStatus = 'idle' | 'authenticating' | 'authenticated'

/**
 * The minimal reactive state this service drives. The Pinia auth store
 * implements it structurally, keeping the service free of any Pinia/Vue import
 * and therefore unit-testable in isolation.
 */
export interface AuthState {
  readonly token: string | null
  setToken(token: string | null): void
  setUser(user: User | null): void
  setStatus(status: AuthStatus): void
  reset(): void
}

/**
 * All authentication business logic and actions live here — components never
 * talk to the gateway or storage directly. Works purely with domain models and
 * throws `AuthError` on failure (produced by the infrastructure layer).
 */
export class AuthService {
  constructor(
    private readonly gateway: AuthGateway,
    private readonly storage: SessionStorage,
    private readonly state: AuthState,
  ) {}

  /**
   * Application startup: rehydrate a persisted token and, if present, always
   * hit `/me` to (a) confirm the session is still alive and (b) refresh the
   * profile. On a 401 the http interceptor drops the session; other failures
   * (e.g. offline) keep the token so a later navigation can retry. Never throws.
   */
  async bootstrap(): Promise<void> {
    const token = this.storage.load()
    if (!token) return

    this.state.setToken(token)
    this.state.setStatus('authenticating')
    try {
      await this.loadCurrentUser()
    } catch {
      // 401 → interceptor already logged out; transient errors → keep token.
      if (!this.isAuthenticated) {
        this.state.reset()
      }
    }
  }

  get isAuthenticated(): boolean {
    return this.state.token !== null
  }

  /** Step 1: ask the backend to email a one-time code. */
  async requestOtp(email: string): Promise<void> {
    await this.gateway.requestOtp(email.trim())
  }

  /** Step 2: exchange the code for a session and persist it. */
  async verifyOtp(email: string, code: string): Promise<void> {
    this.state.setStatus('authenticating')
    try {
      const session = await this.gateway.verifyOtp(email.trim(), code)
      this.storage.save(session.token)
      this.state.setToken(session.token)
      this.state.setUser(session.user)
      this.state.setStatus('authenticated')
    } catch (error) {
      this.state.setStatus('idle')
      throw error
    }
  }

  /** Load `/me` for the current token (used by the router guard on refresh). */
  async loadCurrentUser(): Promise<void> {
    const user = await this.gateway.fetchCurrentUser()
    this.state.setUser(user)
    this.state.setStatus('authenticated')
  }

  /** Drop the session everywhere. */
  logout(): void {
    this.storage.clear()
    this.state.reset()
  }
}
