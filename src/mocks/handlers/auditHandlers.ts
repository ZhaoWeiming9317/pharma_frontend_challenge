/**
 * MSW handlers for Audit Log API
 */

import { http, HttpResponse } from 'msw'
import { mockAuditLogs } from '../data/auditLogs'
import type { AuditLogFilter } from '@/types/audit'

const BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api'

export const auditHandlers = [
  // GET /api/audit-logs - Get audit logs with filters
  http.get(`${BASE_URL}/audit-logs`, ({ request }) => {
    console.log('🔵 MSW: GET /audit-logs')
    
    const url = new URL(request.url)
    const filters: AuditLogFilter = {
      patientId: url.searchParams.get('patientId') || undefined,
      pharmacyId: url.searchParams.get('pharmacyId') || undefined,
      status: (url.searchParams.get('status') as any) || undefined,
      startDate: url.searchParams.get('startDate') || undefined,
      endDate: url.searchParams.get('endDate') || undefined,
    }
    
    let filteredLogs = [...mockAuditLogs]
    
    // Apply filters
    if (filters.patientId) {
      filteredLogs = filteredLogs.filter((log) => log.patientId === filters.patientId)
    }
    
    if (filters.pharmacyId) {
      filteredLogs = filteredLogs.filter((log) => log.pharmacyId === filters.pharmacyId)
    }
    
    if (filters.status) {
      filteredLogs = filteredLogs.filter((log) => log.status === filters.status)
    }
    
    if (filters.startDate) {
      filteredLogs = filteredLogs.filter(
        (log) => new Date(log.createdAt) >= new Date(filters.startDate!)
      )
    }
    
    if (filters.endDate) {
      filteredLogs = filteredLogs.filter(
        (log) => new Date(log.createdAt) <= new Date(filters.endDate!)
      )
    }
    
    return HttpResponse.json(filteredLogs)
  }),

  // GET /api/audit-logs/:id - Get audit log detail
  http.get(`${BASE_URL}/audit-logs/:id`, ({ params }) => {
    const { id } = params
    console.log('🔵 MSW: GET /audit-logs/:id', id)
    
    const log = mockAuditLogs.find((l) => l.id === id)
    
    if (!log) {
      return HttpResponse.json(
        { error: 'Audit log not found' },
        { status: 404 }
      )
    }
    
    return HttpResponse.json(log)
  }),
]
