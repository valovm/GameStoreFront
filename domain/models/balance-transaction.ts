import type { Money } from './money'

/** Ledger entry kind. */
export enum TransactionKind {
  Deposit = 'Deposit',
  Purchase = 'Purchase',
}

/**
 * A balance ledger entry. `amount` is signed — negative for a purchase (debit),
 * positive for a deposit — carried as a precision-safe {@link Money}.
 */
export interface BalanceTransaction {
  id: number
  amount: Money
  kind: TransactionKind
  createdAt: Date
}
