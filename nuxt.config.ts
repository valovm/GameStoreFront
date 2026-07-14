import Aura from '@primevue/themes/aura'

// Backend origin for server-side (SSR) calls. One env var, a whole URL — no
// port math. Set NUXT_BACKEND_URL in every environment (prod: deploy/.env's
// BACKEND_URL; dev: your shell / .env). The `/api/v1` path is NOT here — it
// lives once in runtimeConfig.public.apiBase (below), reused by client & server.
const BACKEND_URL = process.env.NUXT_BACKEND_URL

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-01-01',

  modules: ['@pinia/nuxt', '@primevue/nuxt-module'],

  // Pin the dev server port (backend is on :6000, see BACKEND_URL above).
  devServer: { port: 5180 },

  css: ['@/assets/base.css', 'primeicons/primeicons.css', 'primeflex/primeflex.css'],

  primevue: {
    options: {
      theme: {
        preset: Aura,
        options: { darkModeSelector: '.app-dark' },
      },
    },
  },

  runtimeConfig: {
    // Server-side calls hit the backend directly at this origin (+ apiBase path).
    backendUrl: BACKEND_URL,
    public: {
      // The single API path. Client uses it same-origin; the server prefixes it
      // with backendUrl. Change the version here and both sides follow.
      apiBase: '/api/v1',
    },
  },

  // Public/SEO routes render on the server (the landing at /); authenticated
  // routes are client-only (session lives in localStorage, invisible to the server).
  routeRules: {
    '/play': { ssr: false },
  },

  // Replaces the old Vite proxy: forward /api to the backend during dev.
  // Nitro appends the path after the matched key to the target, so the target
  // must include /api to preserve the full /api/v1/... path Rails expects.
  nitro: {
    devProxy: {
      '/api': { target: `${BACKEND_URL}/api`, changeOrigin: true },
    },
  },

  app: {
    head: {
      title: 'GameStore',
      // `app-dark` is the PrimeVue darkModeSelector — set on <html> so dark is
      // the default theme (SSR + client, no flash).
      htmlAttrs: { lang: 'ru', class: 'app-dark' },
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    },
  },

  typescript: { typeCheck: false },
})
