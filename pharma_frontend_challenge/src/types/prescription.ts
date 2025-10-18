/**
 * Prescription related types
 */

export type PrescriptionStatus = 'PENDING' | 'FULFILLED' | 'FAILED'

export interface PrescriptionDrug {
  drugId: string
  dosage: number
}

export interface Prescription {
  id: string
  patientId: string
  patientName?: string
  pharmacyId: string
  drugs: PrescriptionDrug[]
  status: PrescriptionStatus
  createdAt?: string
}

export interface PrescriptionDetail extends Prescription {
  pharmacyName?: string
  drugsDetail?: Array<{
    drugId: string
    drugName: string
    dosage: number
    isExpired?: boolean
    exceedsAllocation?: boolean
    errorMessage?: string
  }>
}

export interface FulfillmentRequest {
  prescriptionId: string
}

export interface FulfillmentResponse {
  success: boolean
  errors?: string[]
}
