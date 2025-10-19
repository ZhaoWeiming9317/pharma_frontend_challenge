/**
 * Audit log related types
 */

import type { PrescriptionDrug } from './prescription'

export type AuditStatus = 'SUCCESS' | 'FAILED'

export interface AuditLog {
  id: string
  prescriptionId: string
  patientId: string
  pharmacyId: string
  status: AuditStatus
  drugsRequested: PrescriptionDrug[]
  drugsDispensed: PrescriptionDrug[]
  failureReasons?: string[]
  createdAt: string
}

export interface AuditLogFilter {
  patientId?: string
  pharmacyId?: string
  status?: AuditStatus
  startDate?: string
  endDate?: string
}
