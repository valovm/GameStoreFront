import type { SessionStorage } from '@/domain/ports/session-storage'

const TOKEN_KEY = 'gamestore.session.token'

/**
 * localStorage-backed implementation of the {@link SessionStorage} port.
 * On the server (SSR) there is no localStorage, so every method is a safe
 * no-op there — the session is a client-only concern.
 */
export class LocalSessionStorage implements SessionStorage {
  private get available(): boolean {
    return typeof localStorage !== 'undefined'
  }

  load(): string | null {
    if (!this.available) return null
    try {
      return localStorage.getItem(TOKEN_KEY)
    } catch {
      return null
    }
  }

  save(token: string): void {
    if (!this.available) return
    try {
      localStorage.setItem(TOKEN_KEY, token)
    } catch {
      /* storage unavailable (private mode / quota) — session stays in-memory */
    }
  }

  clear(): void {
    if (!this.available) return
    try {
      localStorage.removeItem(TOKEN_KEY)
    } catch {
      /* ignore */
    }
  }
}
