import type { AxiosInstance } from 'axios'
import type { AuthGateway } from '@/domain/ports/auth-gateway'
import type { Session } from '@/domain/models/session'
import type { User } from '@/domain/models/user'
import type {
  AuthSessionDto,
  CurrentUserDto,
  RequestOtpDto,
  VerifyOtpDto,
} from './dto'
import { toSession } from './mappers/session.mapper'
import { toUser } from './mappers/user.mapper'

/**
 * HTTP implementation of the {@link AuthGateway} port. This class is the single
 * owner of endpoint URLs and DTO shapes; everything it returns is already a
 * domain model, and every rejection is already an `AuthError` (produced by the
 * http-client response interceptor).
 */
export class HttpAuthGateway implements AuthGateway {
  constructor(private readonly http: AxiosInstance) {}

  async requestOtp(email: string): Promise<void> {
    const body: RequestOtpDto = { email }
    await this.http.post('/auth/request_otp', body)
  }

  async verifyOtp(email: string, code: string): Promise<Session> {
    const body: VerifyOtpDto = { email, code }
    const { data } = await this.http.post<AuthSessionDto>('/auth/verify_otp', body)
    return toSession(data)
  }

  async fetchCurrentUser(): Promise<User> {
    const { data } = await this.http.get<CurrentUserDto>('/me')
    return toUser(data.user)
  }
}
