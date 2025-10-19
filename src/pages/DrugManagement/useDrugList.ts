/**
 * Drug list management composable
 * Uses unified pagination composable
 */

import { ElMessage } from 'element-plus'
import { useI18n } from 'vue-i18n'
import { usePagination } from '@/composables/usePagination'
import { drugApi } from '@/api'
import type { Drug, CreateDrugDto } from '@/types/drug'

export const useDrugList = () => {
  const { t } = useI18n()

  // Use unified pagination composable
  const pagination = usePagination<Drug>({
    fetchFn: async (params) => {
      const response = await drugApi.getDrugs(params)
      return response.data
    },
  })

  const addDrug = async (data: CreateDrugDto) => {
    try {
      const response = await drugApi.createDrug(data)
      await pagination.refresh() // Refresh to get updated pagination
      ElMessage.success(t('drug.messages.addSuccess'))
      return response.data
    } catch (error) {
      ElMessage.error(t('drug.messages.addFailed'))
      console.error('Failed to add drug:', error)
      throw error
    }
  }

  return {
    // Expose pagination state and methods
    loading: pagination.loading,
    drugs: pagination.data,
    currentPage: pagination.currentPage,
    pageSize: pagination.pageSize,
    total: pagination.total,
    fetchDrugs: pagination.fetchData,
    handlePageChange: pagination.handlePageChange,
    handleSizeChange: pagination.handleSizeChange,

    // Business logic methods
    addDrug,
  }
}
