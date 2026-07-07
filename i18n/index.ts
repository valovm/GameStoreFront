import { createI18n } from 'vue-i18n'
import { ru, type MessageSchema } from './locales/ru'

export const DEFAULT_LOCALE = 'ru'

/**
 * Currency used only as a fallback before the account balance is loaded. The
 * authoritative currency always comes from the backend account (`balance_currency`).
 */
export const DEFAULT_CURRENCY = 'RUB'

/**
 * Date/number formatting is delegated to vue-i18n (Intl under the hood), so
 * components format `createdAt` and monetary amounts via `d()` / `n()` rather
 * than hand-rolled formatting.
 */
export const i18n = createI18n<[MessageSchema], typeof DEFAULT_LOCALE>({
  legacy: false,
  locale: DEFAULT_LOCALE,
  fallbackLocale: DEFAULT_LOCALE,
  messages: { ru },
  datetimeFormats: {
    ru: {
      short: { year: 'numeric', month: '2-digit', day: '2-digit' },
      long: { year: 'numeric', month: 'long', day: 'numeric' },
    },
  },
  numberFormats: {
    ru: {
      currency: { style: 'currency', currency: 'RUB', currencyDisplay: 'symbol' },
      decimal: { style: 'decimal', minimumFractionDigits: 0, maximumFractionDigits: 2 },
    },
  },
})
