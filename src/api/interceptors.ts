/**
 * Axios interceptors
 * Request and response interceptors for authentication, logging, and error handling
 */

import type { AxiosInstance, AxiosResponse, InternalAxiosRequestConfig } from 'axios'
import { ElMessage, ElMessageBox } from 'element-plus'
import { AUTH_CONFIG } from './config'

/**
 * Common API response wrapper
 */
export interface ApiResponse<T = any> {
  success?: boolean
  data?: T
  error?: string
  errors?: string[]
  message?: string
}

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
 * Display error messages to user
 */
const showErrorMessage = (errors: string[] | string) => {
  if (Array.isArray(errors) && errors.length > 0) {
    // Multiple errors - show in MessageBox
    const errorList = errors.map((err, index) => `${index + 1}. ${err}`).join('\n')
    ElMessageBox.alert(errorList, '操作失败', {
      confirmButtonText: '确定',
      type: 'error',
      dangerouslyUseHTMLString: false,
    })
  } else if (typeof errors === 'string') {
    // Single error - show in Message
    ElMessage.error(errors)
  }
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

      // Check if response has business logic errors (success: false)
      const data = response.data as ApiResponse

      // Skip auto error handling if explicitly disabled in config
      const skipAutoError = response.config.headers?.['X-Skip-Auto-Error'] === 'true'

      if (!skipAutoError && data && typeof data === 'object' && 'success' in data) {
        if (data.success === false) {
          // Business logic error
          const errors = data.errors || [data.error || data.message || '操作失败']
          showErrorMessage(errors)

          // Still return the response, but caller can check success field
          return response
        }
      }

      return response
    },
    (error) => {
      console.error('❌ Response Error:', error.response?.data || error.message)

      // Skip auto error handling if explicitly disabled
      const skipAutoError = error.config?.headers?.['X-Skip-Auto-Error'] === 'true'

      if (!skipAutoError) {
        // Extract error information
        const response = error.response
        let errorMessage = '请求失败'
        let errors: string[] = []

        if (response?.data) {
          const data = response.data as ApiResponse

          // Try to get error details
          if (data.errors && Array.isArray(data.errors)) {
            errors = data.errors
          } else if (data.error) {
            errorMessage = data.error
          } else if (data.message) {
            errorMessage = data.message
          }
        }

        // Handle common HTTP errors
        if (response) {
          switch (response.status) {
            case 400:
              if (errors.length === 0) errorMessage = '请求参数错误'
              break
            case 401:
              errorMessage = '未授权，请登录'
              // TODO: Redirect to login
              break
            case 403:
              errorMessage = '拒绝访问'
              break
            case 404:
              errorMessage = '请求的资源不存在'
              break
            case 500:
              errorMessage = '服务器错误'
              break
            case 502:
              errorMessage = '网关错误'
              break
            case 503:
              errorMessage = '服务不可用'
              break
            case 504:
              errorMessage = '网关超时'
              break
          }
        } else if (error.request) {
          errorMessage = '网络请求失败，请检查网络连接'
        }

        // Show error message
        if (errors.length > 0) {
          showErrorMessage(errors)
        } else {
          showErrorMessage(errorMessage)
        }
      }

      return Promise.reject(error)
    },
  )
}
