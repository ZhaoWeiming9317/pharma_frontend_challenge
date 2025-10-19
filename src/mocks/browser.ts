/**
 * MSW browser setup
 * This will intercept HTTP requests in the browser when mock mode is enabled
 */

import { setupWorker } from 'msw/browser'
import { handlers } from './handlers'

// Create MSW worker
export const worker = setupWorker(...handlers)

// Start worker with custom options
export const startMockWorker = async () => {
  if (import.meta.env.VITE_USE_MOCK === 'true') {
    try {
      await worker.start({
        onUnhandledRequest: 'bypass', // Don't warn about unhandled requests
        serviceWorker: {
          url: '/mockServiceWorker.js',
        },
      })
      console.log('🎭 MSW: Mock Service Worker started')
      console.log('🔵 Mock mode enabled - All API calls will be intercepted')
    } catch (error) {
      console.error('❌ MSW: Failed to start Mock Service Worker', error)
    }
  } else {
    console.log('🌐 Real API mode - Requests will go to:', import.meta.env.VITE_API_BASE_URL)
  }
}
