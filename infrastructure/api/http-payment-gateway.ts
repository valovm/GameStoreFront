import type { AxiosInstance } from 'axios'
import type { PaymentGateway } from '@/domain/ports/payment-gateway'
import type { Money } from '@/domain/models/money'
import type { Payment } from '@/domain/models/payment'
import type { PaymentDto, TopUpRequestDto } from './dto'
import { toPayment } from './mappers/payment.mapper'

/**
 * HTTP implementation of the {@link PaymentGateway} port. Sole owner of the
 * billing endpoints and DTOs; returns domain {@link Payment}s and rejects with
 * the normalised error from the http-client interceptor.
 * Contract: /api/v1/billing/payments (POST create, GET /{id} status).
 */
export class HttpPaymentGateway implements PaymentGateway {
  constructor(private readonly http: AxiosInstance) {}

  async createTopUp(amount: Money): Promise<Payment> {
    const body: TopUpRequestDto = {
      // The contract's TopUpRequest.amount is a number; the precision-safe
      // domain string is parsed here at the wire boundary.
      amount: Number.parseFloat(amount.amount),
      currency: amount.currency,
    }
    const { data } = await this.http.post<PaymentDto>('/billing/payments', body)
    return toPayment(data)
  }

  async getPayment(id: number): Promise<Payment> {
    const { data } = await this.http.get<PaymentDto>(`/billing/payments/${id}`)
    return toPayment(data)
  }
}
