/**
 * Pharmacy list management composable
 * Uses unified pagination composable
 */

import { usePagination } from '@/composables/usePagination'
import { pharmacyApi } from '@/api'
import type { PharmacyListItem } from '@/types/pharmacy'

export const usePharmacyList = () => {
  // Use unified pagination composable
  const pagination = usePagination<PharmacyListItem>({
    fetchFn: async (params) => {
      const response = await pharmacyApi.getPharmacies(params)
      return response.data
    },
  })

  return {
    // Expose pagination state and methods
    loading: pagination.loading,
    pharmacies: pagination.data,
    currentPage: pagination.currentPage,
    pageSize: pagination.pageSize,
    total: pagination.total,
    fetchPharmacies: pagination.fetchData,
    handlePageChange: pagination.handlePageChange,
    handleSizeChange: pagination.handleSizeChange,
  }
}
