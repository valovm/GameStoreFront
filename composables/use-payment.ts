/**
 * Facade for balance top-ups: thin wrappers over the per-request PaymentService
 * provided by the container plugin. Components never import the service or
 * infrastructure directly.
 */
export function usePayment() {
  const { $paymentService } = useNuxtApp()

  return {
    createTopUp: (amount: string, currency: string) =>
      $paymentService.createTopUp(amount, currency),
    getStatus: (id: number) => $paymentService.getStatus(id),
  }
}
