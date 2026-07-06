import { i18n } from '@/i18n'

/**
 * Register the existing vue-i18n instance (Russian dictionary + date/number
 * formats) on the Nuxt Vue app. Reused as-is from the SPA — the "keys only in
 * code" rule and all translations are unchanged.
 */
export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.use(i18n)
})
