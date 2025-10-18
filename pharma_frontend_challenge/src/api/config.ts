/**
 * API configuration constants
 */

export const API_CONFIG = {
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
} as const

export const AUTH_CONFIG = {
  tokenKey: 'token',
  tokenPrefix: 'Bearer',
} as const
