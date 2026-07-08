import type { Money } from '@/domain/models/money'
import { i18n } from './index'

/**
 * Single source of truth for money formatting, usable anywhere — components,
 * a directive, or plain TS. Handles both ISO currencies (via Intl) and non-ISO
 * game currencies like `CREDITS`, which `Intl.NumberFormat` rejects: those fall
 * back to a plain decimal plus a localized label (`currency.<CODE>`), so an
 * unknown currency never crashes the render.
 */
export function formatMoney(value: Money): string {
  const numeric = Number.parseFloat(value.amount)
  if (!Number.isFinite(numeric)) {
    return `${value.amount} ${value.currency}`
  }

  const labelKey = `currency.${value.currency}`
  if (i18n.global.te(labelKey)) {
    return `${i18n.global.t(labelKey)} ${i18n.global.n(numeric, { key: 'decimal' })}`
  }

  try {
    return i18n.global.n(numeric, { key: 'currency', currency: value.currency })
  } catch {
    // Currency code not accepted by Intl — degrade gracefully.
    return `${i18n.global.n(numeric, { key: 'decimal' })} ${value.currency}`
  }
}
