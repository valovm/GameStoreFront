import type { Money } from '../models/money'
import type { Payment } from '../models/payment'

/**
 * Port for balance top-ups, expressed in domain terms. The HTTP implementation
 * in infrastructure is the only place that knows the endpoints/DTOs. Methods
 * reject with the normalised error from the http-client interceptor.
 */
export interface PaymentGateway {
  /** Create a top-up payment; the returned {@link Payment} carries the confirmation URL. */
  createTopUp(amount: Money): Promise<Payment>

  /** Fetch a payment's current state (used for status polling). */
  getPayment(id: number): Promise<Payment>
}
