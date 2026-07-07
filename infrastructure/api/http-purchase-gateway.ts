import type { AxiosInstance } from 'axios'
import type { PurchaseGateway } from '@/domain/ports/purchase-gateway'
import type { Money } from '@/domain/models/money'
import type { BalanceTransaction } from '@/domain/models/balance-transaction'
import type { BalanceTransactionDto, PurchaseRequestDto } from './dto'
import { toBalanceTransaction } from './mappers/balance-transaction.mapper'

/**
 * HTTP implementation of the {@link PurchaseGateway} port. Sole owner of the
 * purchase endpoint/DTOs; returns a domain {@link BalanceTransaction} and
 * rejects with the normalised error (e.g. insufficient funds).
 * Contract: POST /api/v1/billing/balance/purchase.
 */
export class HttpPurchaseGateway implements PurchaseGateway {
  constructor(private readonly http: AxiosInstance) {}

  async purchase(amount: Money, code?: string): Promise<BalanceTransaction> {
    const body: PurchaseRequestDto = {
      // Contract's PurchaseRequest.amount is a number; parse the precision-safe
      // domain string at the wire boundary.
      amount: Number.parseFloat(amount.amount),
      currency: amount.currency,
      ...(code ? { code } : {}),
    }
    const { data } = await this.http.post<BalanceTransactionDto>('/billing/balance/purchase', body)
    return toBalanceTransaction(data)
  }
}
