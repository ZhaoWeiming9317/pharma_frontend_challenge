/**
 * Pharmacy Store - Utility methods for pharmacy allocation logic
 * 
 * This store DOES NOT manage pharmacy list data (that's in page-level composables).
 * It only provides reusable utility functions for allocation validation.
 */

import { defineStore } from 'pinia'
import { pharmacyApi } from '@/api'
import type { Pharmacy } from '@/types/pharmacy'

export const usePharmacyStore = defineStore('pharmacy', () => {
  /**
   * Get pharmacy detail by ID from API
   * Used for allocation checking
   */
  const getPharmacyById = async (id: string): Promise<Pharmacy | null> => {
    try {
      const response = await pharmacyApi.getPharmacyById(id)
      return response.data
    } catch (error) {
      console.error('Failed to fetch pharmacy:', error)
      return null
    }
  }

  /**
   * Get drug allocation for a specific pharmacy
   * Used in prescription validation
   */
  const getDrugAllocation = async (
    pharmacyId: string,
    drugId: string
  ): Promise<{ limit: number } | null> => {
    const pharmacy = await getPharmacyById(pharmacyId)
    if (!pharmacy) return null

    const allocation = pharmacy.allocatedDrugs.find((d) => d.drugId === drugId)
    return allocation ? { limit: allocation.limit } : null
  }

  /**
   * Check if requested amount exceeds pharmacy allocation limit
   * Used in prescription validation
   */
  const checkAllocationLimit = async (
    pharmacyId: string,
    drugId: string,
    requestedAmount: number
  ): Promise<boolean> => {
    const allocation = await getDrugAllocation(pharmacyId, drugId)
    if (!allocation) return false
    return requestedAmount <= allocation.limit
  }

  return {
    // Utility methods
    getPharmacyById,
    getDrugAllocation,
    checkAllocationLimit,
  }
})
