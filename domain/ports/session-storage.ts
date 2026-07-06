/**
 * Port for persisting the session token across page reloads. The application
 * layer depends on this abstraction; a concrete localStorage adapter lives in
 * infrastructure.
 */
export interface SessionStorage {
  /** Return the stored token, or `null` if none. */
  load(): string | null

  /** Persist the token. */
  save(token: string): void

  /** Remove any stored token. */
  clear(): void
}
