import type { Money } from '../models/money'
import type { BalanceTransaction } from '../models/balance-transaction'

/**
 * Port for debiting the balance (an in-game purchase). The HTTP implementation
 * is the only place that knows the endpoint/DTOs. Rejects with the normalised
 * error from the http-client interceptor (e.g. insufficient funds).
 */
export interface PurchaseGateway {
  /**
   * Debit `amount` from the balance. `code` is optional ledger metadata that
   * identifies what was bought (e.g. game + SKU).
   */
  purchase(amount: Money, code?: string): Promise<BalanceTransaction>
}
