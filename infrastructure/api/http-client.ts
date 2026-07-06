import axios, { AxiosError, type AxiosInstance } from 'axios'
import { AuthErrorCode } from '@/domain/errors/auth-error'
import { toAuthError } from './mappers/error.mapper'

/** Supplies the current bearer token without infrastructure importing the store. */
export type TokenProvider = () => string | null

/** Called whenever the backend answers 401, so the app can drop the session. */
export type UnauthorizedHandler = () => void

export interface HttpClientOptions {
  /** Base URL for the API — absolute on the server, relative on the client. */
  baseURL: string
  getToken: TokenProvider
  onUnauthorized?: UnauthorizedHandler
}

/**
 * Build the axios instance every gateway uses. Two interceptors:
 *  - request: attach `Authorization: Bearer <token>` when a token exists;
 *  - response: normalise any failure into an `AuthError` and fire the
 *    unauthorized handler on 401.
 */
export function createHttpClient({ baseURL, getToken, onUnauthorized }: HttpClientOptions): AxiosInstance {
  const client = axios.create({
    baseURL,
    headers: { 'Content-Type': 'application/json' },
  })

  client.interceptors.request.use((config) => {
    const token = getToken()
    if (token) {
      config.headers.set('Authorization', `Bearer ${token}`)
    }
    return config
  })

  client.interceptors.response.use(
    (response) => response,
    (error: AxiosError) => {
      const isNetworkError = !error.response
      const authError = toAuthError(error.response?.data, isNetworkError)

      if (authError.code === AuthErrorCode.Unauthorized) {
        onUnauthorized?.()
      }

      return Promise.reject(authError)
    },
  )

  return client
}
