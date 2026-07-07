/**
 * Wire types mirroring the backend contract 1:1 (snake_case, ISO strings).
 * These are the ONLY representation of the backend's shapes; nothing outside
 * `infrastructure/api` should import from this file. Mappers translate DTOs
 * into domain models.
 * Source: http://localhost:3000/api-docs/v1/swagger.yaml
 */

export interface UserDto {
  id: number
  email: string
  created_at: string
  /** Precision-safe decimal string, e.g. "0.0". */
  balance: string
  /** ISO 4217 currency code, e.g. "USD". */
  balance_currency: string
}

export interface AuthSessionDto {
  token: string
  user: UserDto
}

export interface CurrentUserDto {
  user: UserDto
}

export interface RequestOtpDto {
  email: string
}

export interface VerifyOtpDto {
  email: string
  code: string
}

/** Billing: create-payment request body. `amount` is a number per the contract. */
export interface TopUpRequestDto {
  amount: number
  currency: string
}

/** Billing: a payment intent. */
export interface PaymentDto {
  id: number
  amount: string
  currency: string
  status: 'pending' | 'succeeded' | 'failed'
  reference: string
  confirmation_url?: string | null
}

/** Billing: purchase (balance debit) request body. `amount` is a number. */
export interface PurchaseRequestDto {
  amount: number
  currency: string
  code?: string
}

/** Billing: a signed ledger entry. */
export interface BalanceTransactionDto {
  id: number
  amount: string
  currency: string
  kind: 'deposit' | 'purchase'
  created_at: string
}

/** Every backend failure shares this envelope. */
export interface ApiErrorDto {
  error: {
    code: string
    message: string
    details?: Record<string, string[]>
  }
}
