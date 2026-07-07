/**
 * Public bridge contract — the API a game dials to buy something. This is OUR
 * outward interface (not the backend contract): plain, serializable shapes so an
 * embedded/external game can call it over `window.GameStore` regardless of Vue.
 */

/** What the game passes. `amount` may be a number or a decimal string. */
export interface GamePurchaseRequest {
  /** Game identifier (id/slug). */
  game: string
  /** Positive amount to charge, in the account currency. */
  amount: number | string
  /** Optional item code/SKU. */
  sku?: string
}

/** The debit went through. */
export interface ChargedOutcome {
  status: 'charged'
  transaction: {
    id: number
    /** Signed decimal string (negative for the debit). */
    amount: string
    currency: string
    kind: 'deposit' | 'purchase'
    /** ISO 8601 timestamp. */
    createdAt: string
  }
}

/** The debit was refused (e.g. insufficient funds) or failed. */
export interface DeclinedOutcome {
  status: 'declined'
  /** Machine-readable internal reason code (e.g. "InsufficientFunds"). */
  reason: string
  /** Human-readable detail, when available. */
  message?: string
}

export type GamePurchaseOutcome = ChargedOutcome | DeclinedOutcome

/** The object exposed as `window.GameStore`. */
export interface GameStoreBridge {
  purchase(request: GamePurchaseRequest): Promise<GamePurchaseOutcome>
}
