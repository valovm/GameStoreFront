import type { PurchaseInput } from '@/application/services/purchase.service'

/**
 * Facade for in-app purchase callers (e.g. a Vue game component). Thin wrapper
 * over the per-request PurchaseService. External games use the window bridge
 * (see plugins/game-bridge.client.ts) instead.
 */
export function usePurchase() {
  const { $purchaseService } = useNuxtApp()
  return {
    purchase: (input: PurchaseInput) => $purchaseService.purchase(input),
  }
}
