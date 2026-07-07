import { AuthError, AuthErrorCode } from '@/domain/errors/auth-error'
import type { ApiErrorDto } from '../dto'

/** Backend wire codes → internal codes. The single place they are referenced. */
const CODE_MAP: Record<string, AuthErrorCode> = {
  otp_invalid: AuthErrorCode.InvalidCode,
  otp_expired: AuthErrorCode.CodeExpired,
  otp_not_found: AuthErrorCode.NoActiveCode,
  otp_attempts_exceeded: AuthErrorCode.TooManyAttempts,
  otp_throttled: AuthErrorCode.Throttled,
  validation_failed: AuthErrorCode.Validation,
  unauthorized: AuthErrorCode.Unauthorized,
  // billing
  insufficient_funds: AuthErrorCode.InsufficientFunds,
  currency_mismatch: AuthErrorCode.CurrencyMismatch,
  invalid_amount: AuthErrorCode.InvalidAmount,
  payment_not_found: AuthErrorCode.PaymentNotFound,
}

/** Type guard for the backend's error envelope. */
function isApiErrorDto(data: unknown): data is ApiErrorDto {
  return (
    typeof data === 'object' &&
    data !== null &&
    'error' in data &&
    typeof (data as ApiErrorDto).error?.code === 'string'
  )
}

/**
 * Convert whatever axios rejected with into an {@link AuthError}.
 * `responseData` is the parsed body (if any); `isNetworkError` is true when the
 * request never got a response.
 */
export function toAuthError(responseData: unknown, isNetworkError: boolean): AuthError {
  if (isNetworkError) {
    return new AuthError(AuthErrorCode.Network)
  }

  if (isApiErrorDto(responseData)) {
    const { code, message, details } = responseData.error
    return new AuthError(CODE_MAP[code] ?? AuthErrorCode.Unknown, message, details)
  }

  return new AuthError(AuthErrorCode.Unknown)
}
