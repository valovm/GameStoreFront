import { PaymentStatus } from '@/domain/models/payment'
import type { Payment } from '@/domain/models/payment'
import type { PaymentDto } from '../dto'

/** Backend wire statuses → internal {@link PaymentStatus}. */
const STATUS_MAP: Record<PaymentDto['status'], PaymentStatus> = {
  pending: PaymentStatus.Pending,
  succeeded: PaymentStatus.Succeeded,
  failed: PaymentStatus.Failed,
}

/** Translate a backend payment payload into the internal {@link Payment} entity. */
export function toPayment(dto: PaymentDto): Payment {
  return {
    id: dto.id,
    status: STATUS_MAP[dto.status] ?? PaymentStatus.Pending,
    amount: { amount: dto.amount, currency: dto.currency },
    confirmationUrl: dto.confirmation_url ?? undefined,
  }
}
