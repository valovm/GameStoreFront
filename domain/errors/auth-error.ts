/**
 * Internal, backend-agnostic error codes. The infrastructure layer maps the
 * backend's wire codes (`otp_invalid`, `unauthorized`, …) onto these, so the
 * rest of the app — and the i18n dictionary — never references API strings.
 */
export enum AuthErrorCode {
  /** The submitted OTP code is wrong. */
  InvalidCode = 'InvalidCode',
  /** The OTP code has expired; a new one must be requested. */
  CodeExpired = 'CodeExpired',
  /** No active OTP code exists for this email. */
  NoActiveCode = 'NoActiveCode',
  /** Too many verification attempts; a new code must be requested. */
  TooManyAttempts = 'TooManyAttempts',
  /** Resend cooldown is still active. */
  Throttled = 'Throttled',
  /** Client-side/validation failure reported by the backend. */
  Validation = 'Validation',
  /** Missing/invalid/expired session token. */
  Unauthorized = 'Unauthorized',
  /** The request never reached the backend (network/proxy failure). */
  Network = 'Network',
  /** Anything we did not explicitly map. */
  Unknown = 'Unknown',
}

/** Per-field validation messages, keyed by field name. */
export type AuthErrorDetails = Record<string, string[]>

/**
 * The single error type surfaced to the application and presentation layers.
 * Business code catches `AuthError` and switches on `code`; UI turns `code`
 * into an i18n key. No backend shapes leak past infrastructure.
 */
export class AuthError extends Error {
  readonly code: AuthErrorCode
  readonly details?: AuthErrorDetails

  constructor(code: AuthErrorCode, message?: string, details?: AuthErrorDetails) {
    super(message ?? code)
    this.name = 'AuthError'
    this.code = code
    this.details = details
  }
}
