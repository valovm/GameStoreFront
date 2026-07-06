import type { Money } from '@/domain/models/money'
import { i18n } from './index'

/**
 * Single source of truth for money formatting, usable anywhere — components,
 * a directive, or plain TS — because it reads the shared i18n instance rather
 * than requiring `useI18n()` in a setup scope. The precision-safe amount string
 * is parsed to a number only here, at the display boundary; the currency is
 * applied per value over the `currency` number-format preset (see ./index.ts).
 */
export function formatMoney(value: Money): string {
  const numeric = Number.parseFloat(value.amount)
  if (!Number.isFinite(numeric)) {
    return `${value.amount} ${value.currency}`
  }
  return i18n.global.n(numeric, { key: 'currency', currency: value.currency })
}
