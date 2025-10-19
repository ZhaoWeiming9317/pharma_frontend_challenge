/**
 * Pharmacy API service
 * Real API calls using axios - will be intercepted by MSW in mock mode
 */

import client from '../client'
import type { Pharmacy, PharmacyListItem } from '@/types/pharmacy'

export const pharmacyApi = {
  /**
   * Get all pharmacies (list view)
   */
  getPharmacies: () => {
    return client.get<PharmacyListItem[]>('/pharmacies')
  },

  /**
   * Get pharmacy detail by ID (includes allocated drugs)
   */
  getPharmacyById: (id: string) => {
    return client.get<Pharmacy>(`/pharmacies/${id}`)
  },
}
