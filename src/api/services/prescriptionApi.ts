/**
 * Prescription API service
 * Real API calls using axios - will be intercepted by MSW in mock mode
 */

import client from '../client'
import type { Prescription, PrescriptionDetail, FulfillmentResponse } from '@/types/prescription'
import type { PaginationParams, PaginatedResponse } from '@/types/pagination'

export const prescriptionApi = {
  /**
   * Get all prescriptions with pagination
   */
  getPrescriptions: (params?: PaginationParams) => {
    return client.get<PaginatedResponse<Prescription>>('/prescriptions', { params })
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
