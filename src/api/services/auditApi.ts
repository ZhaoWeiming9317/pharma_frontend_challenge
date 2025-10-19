/**
 * Audit log API service
 * Real API calls using axios - will be intercepted by MSW in mock mode
 */

import client from '../client'
import type { AuditLog, AuditLogFilter } from '@/types/audit'

export const auditApi = {
  /**
   * Get audit logs with optional filters
   */
  getAuditLogs: (filters?: AuditLogFilter) => {
    return client.get<AuditLog[]>('/audit-logs', { params: filters })
  },

  /**
   * Get audit log detail by ID
   */
  getAuditLogById: (id: string) => {
    return client.get<AuditLog>(`/audit-logs/${id}`)
  },
}
