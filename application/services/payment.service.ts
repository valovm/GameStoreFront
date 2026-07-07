import type { PaymentGateway } from '@/domain/ports/payment-gateway'
import type { Payment } from '@/domain/models/payment'
import type { Money } from '@/domain/models/money'

/**
 * Balance top-up use-cases. Holds no UI/timer concerns — the dialog owns the
 * 1-second polling loop and calls {@link getStatus}; on success it re-fetches
 * the user via AuthService. This service only talks to the gateway.
 */
export class PaymentService {
  constructor(private readonly gateway: PaymentGateway) {}

  /** Create a top-up payment for `amount` in `currency` (the account currency). */
  createTopUp(amount: string, currency: string): Promise<Payment> {
    const money: Money = { amount: amount.trim(), currency }
    return this.gateway.createTopUp(money)
  }

  /** Fetch a payment's current status (polled by the dialog). */
  getStatus(id: number): Promise<Payment> {
    return this.gateway.getPayment(id)
  }
}
