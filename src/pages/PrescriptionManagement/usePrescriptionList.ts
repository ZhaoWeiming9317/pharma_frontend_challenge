/**
 * Prescription list management composable
 * Uses unified pagination composable
 */

import { usePagination } from '@/composables/usePagination'
import { prescriptionApi } from '@/api'
import type { Prescription } from '@/types/prescription'

export const usePrescriptionList = () => {
  // Use unified pagination composable
  const pagination = usePagination<Prescription>({
    fetchFn: async (params) => {
      const response = await prescriptionApi.getPrescriptions(params)
      return response.data
    },
  })

  /**
   * Update prescription status locally after fulfillment
   * @param id - Prescription ID
   * @param status - New status ('FULFILLED' or 'FAILED')
   */
  const updatePrescriptionStatus = (id: string, status: 'FULFILLED' | 'FAILED') => {
    const prescription = pagination.data.value.find((p) => p.id === id)
    if (prescription) {
      prescription.status = status
    }
  }

  return {
    // Expose pagination state and methods
    loading: pagination.loading,
    prescriptions: pagination.data,
    currentPage: pagination.currentPage,
    pageSize: pagination.pageSize,
    total: pagination.total,
    fetchPrescriptions: pagination.fetchData,
    handlePageChange: pagination.handlePageChange,
    handleSizeChange: pagination.handleSizeChange,

    // Business logic methods
    updatePrescriptionStatus,
  }
}
