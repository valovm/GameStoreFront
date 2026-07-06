/**
 * Client-only session bootstrap. Runs after the container plugin (numeric
 * prefix ordering) and before route middleware, so by the time the auth guard
 * evaluates, the persisted token has been validated against `/me` and the
 * profile is loaded. The `.client` suffix keeps this off the server, where the
 * token (localStorage) is invisible anyway.
 */
export default defineNuxtPlugin(async (nuxtApp) => {
  await nuxtApp.$authService.bootstrap()
})
