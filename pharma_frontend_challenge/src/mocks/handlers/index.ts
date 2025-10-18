/**
 * MSW handlers index
 * Combines all API handlers
 */

import { drugHandlers } from './drugHandlers'
import { pharmacyHandlers } from './pharmacyHandlers'
import { prescriptionHandlers } from './prescriptionHandlers'
import { auditHandlers } from './auditHandlers'

export const handlers = [
  ...drugHandlers,
  ...pharmacyHandlers,
  ...prescriptionHandlers,
  ...auditHandlers,
]
