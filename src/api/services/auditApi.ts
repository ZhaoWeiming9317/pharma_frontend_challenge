/**
 * Audit log API service
 * Real API calls using axios - will be intercepted by MSW in mock mode
 */

import client from '../client'
import type { AuditLog, AuditLogFilter } from '@/types/audit'
import type { PaginationParams, PaginatedResponse } from '@/types/pagination'

export interface AuditLogQuery extends PaginationParams, AuditLogFilter {}

export const auditApi = {
  /**
   * Get audit logs with optional filters and pagination
   */
  getAuditLogs: (params?: AuditLogQuery) => {
    return client.get<PaginatedResponse<AuditLog>>('/audit-logs', { params })
  },

  /**
   * Get audit log detail by ID
   */
  getAuditLogById: (id: string) => {
    return client.get<AuditLog>(`/audit-logs/${id}`)
  },
}
