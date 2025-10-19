/**
 * Axios interceptors
 * Request and response interceptors for authentication, logging, and error handling
 */

import type { AxiosInstance, AxiosRequestConfig, AxiosResponse, InternalAxiosRequestConfig } from 'axios'
import { AUTH_CONFIG } from './config'

/**
 * Setup request interceptor
 */
export const setupRequestInterceptor = (client: AxiosInstance) => {
  client.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
      // Add auth token if exists
      const token = localStorage.getItem(AUTH_CONFIG.tokenKey)
      if (token) {
        config.headers.Authorization = `${AUTH_CONFIG.tokenPrefix} ${token}`
      }
      
      // Log request in development
      if (import.meta.env.DEV) {
        console.log('🚀 API Request:', config.method?.toUpperCase(), config.url)
      }
      
      return config
    },
    (error) => {
      console.error('❌ Request Error:', error)
      return Promise.reject(error)
    },
  )
}

/**
 * Setup response interceptor
 */
export const setupResponseInterceptor = (client: AxiosInstance) => {
  client.interceptors.response.use(
    (response: AxiosResponse) => {
      // Log response in development
      if (import.meta.env.DEV) {
        console.log('✅ API Response:', response.config.url, response.data)
      }
      return response
    },
    (error) => {
      console.error('❌ Response Error:', error.response?.data || error.message)
      
      // Handle common errors
      if (error.response) {
        switch (error.response.status) {
          case 401:
            // Unauthorized - redirect to login
            console.error('Unauthorized access')
            break
          case 403:
            // Forbidden
            console.error('Forbidden access')
            break
          case 404:
            // Not found
            console.error('Resource not found')
            break
          case 500:
            // Server error
            console.error('Server error')
            break
        }
      }
      
      return Promise.reject(error)
    },
  )
}
