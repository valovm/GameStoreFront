import { AuthError, AuthErrorCode } from '@/domain/errors/auth-error'
import type { PurchaseGateway } from '@/domain/ports/purchase-gateway'
import type { BalanceTransaction } from '@/domain/models/balance-transaction'
import type { Money } from '@/domain/models/money'

/** What a game passes to the purchase method. Currency is filled by the project. */
export interface PurchaseInput {
  /** Game identifier (id/slug) — stored as ledger metadata. */
  game: string
  /** Positive amount to debit, as a precision-safe string. */
  amount: string
  /** Optional item code/SKU within the game. */
  sku?: string
}

/** Ambient context the service needs from the app (account currency + refresh). */
export interface PurchaseContext {
  /** Current account currency (from the authenticated user's balance). */
  getCurrency(): string | undefined
  /** Re-fetch the user so the balance reflects the debit. */
  refreshBalance(): Promise<void>
}

/**
 * In-game purchase use-case. A game calls {@link purchase} with its id + amount;
 * the project supplies the account currency, debits via the gateway, then
 * refreshes the balance. Rejects with an {@link AuthError} (e.g. InsufficientFunds).
 */
export class PurchaseService {
  constructor(
    private readonly gateway: PurchaseGateway,
    private readonly ctx: PurchaseContext,
  ) {}

  async purchase(input: PurchaseInput): Promise<BalanceTransaction> {
    const currency = this.ctx.getCurrency()
    if (!currency) {
      // Not authenticated / no account — nothing to debit.
      throw new AuthError(AuthErrorCode.Unauthorized)
    }

    const money: Money = { amount: input.amount.trim(), currency }
    const code = input.sku ? `${input.game}:${input.sku}` : input.game

    const transaction = await this.gateway.purchase(money, code)
    await this.ctx.refreshBalance()
    return transaction
  }
}
