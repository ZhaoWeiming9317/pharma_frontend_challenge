/**
 * API exports
 * Centralized export for all API services
 */

// Core client and configuration
export { default as client } from './client'
export { API_CONFIG, AUTH_CONFIG } from './config'
export { setupRequestInterceptor, setupResponseInterceptor } from './interceptors'

// API services
export * from './services'
