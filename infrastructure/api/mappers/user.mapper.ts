import type { User } from '@/domain/models/user'
import type { UserDto } from '../dto'

/** Translate a backend user payload into the internal {@link User} entity. */
export function toUser(dto: UserDto): User {
  return {
    id: dto.id,
    email: dto.email,
    createdAt: new Date(dto.created_at),
    balance: {
      amount: dto.balance,
      currency: dto.balance_currency,
    },
  }
}
