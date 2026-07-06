import { AuthError, AuthErrorCode } from '@/domain/errors/auth-error'

/** i18n key for a given internal error code (e.g. `errors.InvalidCode`). */
export function authErrorKey(code: AuthErrorCode): string {
  return `errors.${code}`
}

/** Narrow any thrown value to an internal {@link AuthErrorCode}. */
export function authErrorCodeOf(error: unknown): AuthErrorCode {
  return error instanceof AuthError ? error.code : AuthErrorCode.Unknown
}

/**
 * Resolve any thrown value to a translatable error key. Non-`AuthError`
 * failures fall back to the generic unknown-error key.
 */
export function errorKeyOf(error: unknown): string {
  return authErrorKey(authErrorCodeOf(error))
}
