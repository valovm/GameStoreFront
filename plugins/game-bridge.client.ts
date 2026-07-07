import { AuthError, AuthErrorCode } from '@/domain/errors/auth-error'
import { TransactionKind } from '@/domain/models/balance-transaction'
import type {
  GamePurchaseOutcome,
  GamePurchaseRequest,
  GameStoreBridge,
} from '@/bridge/contract'

/**
 * Exposes the purchase method as `window.GameStore.purchase(...)` so a game
 * (embedded canvas, script, iframe host) can trigger a balance debit "по
 * контракту". It forwards to the per-request PurchaseService, then always
 * resolves with a plain, serializable outcome — `charged` (debit happened) or
 * `declined` (e.g. insufficient funds) — so games never deal with exceptions.
 * Client-only: the bridge is a browser integration point.
 */
export default defineNuxtPlugin((nuxtApp) => {
  async function purchase(request: GamePurchaseRequest): Promise<GamePurchaseOutcome> {
    try {
      const tx = await nuxtApp.$purchaseService.purchase({
        game: request.game,
        amount: String(request.amount),
        sku: request.sku,
      })
      return {
        status: 'charged',
        transaction: {
          id: tx.id,
          amount: tx.amount.amount,
          currency: tx.amount.currency,
          kind: tx.kind === TransactionKind.Purchase ? 'purchase' : 'deposit',
          createdAt: tx.createdAt.toISOString(),
        },
      }
    } catch (error) {
      const reason = error instanceof AuthError ? error.code : AuthErrorCode.Unknown
      const message = error instanceof AuthError ? error.message : undefined
      return { status: 'declined', reason, message }
    }
  }

  const bridge: GameStoreBridge = { purchase }
  ;(window as unknown as { GameStore: GameStoreBridge }).GameStore = bridge

  return { provide: { gameStore: bridge } }
})
