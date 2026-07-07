import { TransactionKind } from '@/domain/models/balance-transaction'
import type { BalanceTransaction } from '@/domain/models/balance-transaction'
import type { BalanceTransactionDto } from '../dto'

/** Backend wire kinds → internal {@link TransactionKind}. */
const KIND_MAP: Record<BalanceTransactionDto['kind'], TransactionKind> = {
  deposit: TransactionKind.Deposit,
  purchase: TransactionKind.Purchase,
}

/** Translate a backend ledger entry into the internal {@link BalanceTransaction}. */
export function toBalanceTransaction(dto: BalanceTransactionDto): BalanceTransaction {
  return {
    id: dto.id,
    amount: { amount: dto.amount, currency: dto.currency },
    kind: KIND_MAP[dto.kind] ?? TransactionKind.Purchase,
    createdAt: new Date(dto.created_at),
  }
}
