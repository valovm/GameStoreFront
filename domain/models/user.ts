import type { Money } from './money'

/**
 * Internal user entity. Deliberately decoupled from the backend payload
 * (camelCase fields, `Date` instead of an ISO string, `balance` as a {@link Money}
 * value object). API DTOs are mapped into this shape inside the infrastructure layer.
 */
export interface User {
  id: number
  email: string
  createdAt: Date
  balance: Money
}
