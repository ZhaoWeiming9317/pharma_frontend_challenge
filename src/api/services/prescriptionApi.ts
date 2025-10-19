/**
 * Prescription API service
 * Real API calls using axios - will be intercepted by MSW in mock mode
 */

import client from '../client'
import type {
  Prescription,
  PrescriptionDetail,
  FulfillmentRequest,
  FulfillmentResponse,
} from '@/types/prescription'

export const prescriptionApi = {
  /**
   * Get all prescriptions
   */
  getPrescriptions: () => {
    return client.get<Prescription[]>('/prescriptions')
  },

  /**
   * Get prescription detail by ID
   */
  getPrescriptionById: (id: string) => {
    return client.get<PrescriptionDetail>(`/prescriptions/${id}`)
  },

  /**
   * Fulfill prescription
   */
  fulfillPrescription: (id: string) => {
    return client.post<FulfillmentResponse>(`/prescriptions/${id}/fulfill`)
  },
}
