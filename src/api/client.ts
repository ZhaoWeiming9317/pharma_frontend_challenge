/**
 * Axios HTTP client
 * Centralized axios instance with interceptors configured
 */

import axios from 'axios'
import type { AxiosInstance } from 'axios'
import { API_CONFIG } from './config'
import { setupRequestInterceptor, setupResponseInterceptor } from './interceptors'

/**
 * Create and configure the main HTTP client
 */
const createClient = (): AxiosInstance => {
  const instance = axios.create(API_CONFIG)
  
  // Setup interceptors
  setupRequestInterceptor(instance)
  setupResponseInterceptor(instance)
  
  return instance
}

// Export the configured client instance
export const client = createClient()

// Default export for backward compatibility
export default client
