/**
 * Monetary value. `amount` is kept as the backend's precision-safe decimal
 * string (never a float) to avoid rounding drift; it is parsed to a number only
 * at the formatting boundary (the amount component). `currency` is an ISO 4217
 * code (e.g. `USD`, `RUB`).
 */
export interface Money {
  amount: string
  currency: string
}
