import type { User } from './user'

/**
 * An authenticated session: an opaque bearer token plus the user it belongs to.
 */
export interface Session {
  token: string
  user: User
}
