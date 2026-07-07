import Aura from '@primevue/themes/aura'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-01-01',

  modules: ['@pinia/nuxt', '@primevue/nuxt-module'],

  // Backend listens on :3000 — Nuxt's default port too, so move dev off it.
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
    // Server-side calls hit the backend directly (no proxy on the server).
    apiInternalBase: 'http://localhost:3000/api/v1',
    public: {
      // Client-side calls go through the dev proxy / same-origin gateway below.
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
      '/api': { target: 'http://localhost:3000/api', changeOrigin: true },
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
