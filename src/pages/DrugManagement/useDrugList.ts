/**
 * Drug list management composable
 * Uses unified pagination composable
 */

import { ElMessage, ElMessageBox } from 'element-plus'
import { useI18n } from 'vue-i18n'
import { usePagination } from '@/composables/usePagination'
import { drugApi } from '@/api'
import type { Drug, CreateDrugDto, UpdateDrugDto } from '@/types/drug'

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

  const updateDrug = async (data: UpdateDrugDto) => {
    try {
      const response = await drugApi.updateDrug(data.id, data)
      await pagination.refresh() // Refresh to get updated data
      ElMessage.success(t('drug.messages.updateSuccess'))
      return response.data
    } catch (error) {
      ElMessage.error(t('drug.messages.updateFailed'))
      console.error('Failed to update drug:', error)
      throw error
    }
  }

  const deleteDrug = async (id: string) => {
    try {
      await ElMessageBox.confirm(t('drug.messages.deleteConfirm'), t('common.warning'), {
        confirmButtonText: t('common.confirm'),
        cancelButtonText: t('common.cancel'),
        type: 'warning',
      })

      await drugApi.deleteDrug(id)
      await pagination.refresh() // Refresh to get updated pagination
      ElMessage.success(t('drug.messages.deleteSuccess'))
    } catch (error: any) {
      if (error !== 'cancel') {
        ElMessage.error(t('drug.messages.deleteFailed'))
        console.error('Failed to delete drug:', error)
        throw error
      }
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
    updateDrug,
    deleteDrug,
  }
}
