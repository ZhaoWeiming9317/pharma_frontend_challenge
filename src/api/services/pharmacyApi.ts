/**
 * Pharmacy API service
 * Real API calls using axios - will be intercepted by MSW in mock mode
 */

import client from '../client'
import type { Pharmacy, PharmacyListItem } from '@/types/pharmacy'
import type { PaginationParams, PaginatedResponse } from '@/types/pagination'

export const pharmacyApi = {
  /**
   * Get all pharmacies (list view) with pagination
   */
  getPharmacies: (params?: PaginationParams) => {
    return client.get<PaginatedResponse<PharmacyListItem>>('/pharmacies', { params })
  },

  /**
   * Get pharmacy detail by ID (includes allocated drugs)
   */
  getPharmacyById: (id: string) => {
    return client.get<Pharmacy>(`/pharmacies/${id}`)
  },
}
