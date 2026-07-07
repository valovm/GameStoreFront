import type { Money } from './money'

/**
 * Internal, backend-agnostic payment lifecycle. The infrastructure layer maps
 * the backend's wire statuses onto these three.
 */
export enum PaymentStatus {
  /** Created, awaiting completion in the external payment system. */
  Pending = 'Pending',
  /** Paid — funds captured, balance can be refreshed. */
  Succeeded = 'Succeeded',
  /** Declined, cancelled or errored. */
  Failed = 'Failed',
}

/**
 * A balance top-up payment. `confirmationUrl` is present right after creation —
 * it's the external payment-system page the user must open to pay.
 */
export interface Payment {
  id: number
  status: PaymentStatus
  amount: Money
  confirmationUrl?: string
}
