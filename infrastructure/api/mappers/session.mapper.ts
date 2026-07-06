import type { Session } from '@/domain/models/session'
import type { AuthSessionDto } from '../dto'
import { toUser } from './user.mapper'

/** Translate the verify-OTP response into the internal {@link Session}. */
export function toSession(dto: AuthSessionDto): Session {
  return {
    token: dto.token,
    user: toUser(dto.user),
  }
}
