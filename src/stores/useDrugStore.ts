/**
 * Drug Store - Utility methods for drug-related business logic
 * 
 * This store DOES NOT manage drug list data (that's in page-level composables).
 * It only provides reusable utility functions for drug validation.
 */

import { defineStore } from 'pinia'
import { drugApi } from '@/api'
import type { Drug } from '@/types/drug'

export const useDrugStore = defineStore('drug', () => {
  /**
   * Get drug by ID from API
   * Used for validation across different pages
   */
  const getDrugById = async (id: string): Promise<Drug | null> => {
    try {
      const response = await drugApi.getDrugById(id)
      return response.data
    } catch (error) {
      console.error('Failed to fetch drug:', error)
      return null
    }
  }

  /**
   * Check if a drug is expired
   * Used in prescription validation
   */
  const isDrugExpired = (expiryDate: string): boolean => {
    return new Date(expiryDate) < new Date()
  }

  /**
   * Check if drug has sufficient stock
   * Used in prescription validation
   */
  const checkStock = (currentStock: number, requestedAmount: number): boolean => {
    return currentStock >= requestedAmount
  }

  return {
    // Utility methods
    getDrugById,
    isDrugExpired,
    checkStock,
  }
})
