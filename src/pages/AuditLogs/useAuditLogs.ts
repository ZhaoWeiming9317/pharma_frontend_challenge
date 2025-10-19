/**
 * Audit logs management composable
 * Uses unified pagination composable with filter support
 */

import { ref } from 'vue'
import { usePagination } from '@/composables/usePagination'
import { auditApi } from '@/api'
import type { AuditLog, AuditLogFilter } from '@/types/audit'

export const useAuditLogs = () => {
  const currentFilters = ref<AuditLogFilter>({})

  // Use unified pagination composable
  const pagination = usePagination<AuditLog>({
    fetchFn: async (params) => {
      const response = await auditApi.getAuditLogs({
        ...params,
        ...currentFilters.value, // Merge filter params
      })
      return response.data
    },
  })

  /**
   * Fetch audit logs with optional filters
   * @param filters - Optional filter criteria for audit logs
   */
  const fetchAuditLogs = async (filters?: AuditLogFilter) => {
    currentFilters.value = filters || {}
    await pagination.fetchData()
  }

  /**
   * Reset all filters and refresh data
   */
  const resetFilters = () => {
    currentFilters.value = {}
    pagination.reset()
    pagination.fetchData()
  }

  return {
    // Expose pagination state and methods
    loading: pagination.loading,
    logs: pagination.data,
    currentPage: pagination.currentPage,
    pageSize: pagination.pageSize,
    total: pagination.total,
    handlePageChange: pagination.handlePageChange,
    handleSizeChange: pagination.handleSizeChange,

    // Filter methods
    currentFilters,
    fetchAuditLogs,
    resetFilters,
  }
}
