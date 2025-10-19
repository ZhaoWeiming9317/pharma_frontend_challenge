/**
 * Drug list management composable
 * Similar to React custom hooks
 */

import { ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { useI18n } from 'vue-i18n'
import { drugApi } from '@/api'
import type { Drug, CreateDrugDto, UpdateDrugDto } from '@/types/drug'

export const useDrugList = () => {
  const { t } = useI18n()
  const loading = ref(false)
  const drugs = ref<Drug[]>([])

  // Pagination state
  const currentPage = ref(1)
  const pageSize = ref(10)
  const total = ref(0)

  const fetchDrugs = async () => {
    loading.value = true
    try {
      const response = await drugApi.getDrugs({
        page: currentPage.value,
        pageSize: pageSize.value,
      })
      drugs.value = response.data.data
      total.value = response.data.total
    } catch (error) {
      ElMessage.error(t('drug.messages.loadFailed'))
      console.error('Failed to fetch drugs:', error)
    } finally {
      loading.value = false
    }
  }

  const addDrug = async (data: CreateDrugDto) => {
    try {
      const response = await drugApi.createDrug(data)
      await fetchDrugs() // Refresh to get updated pagination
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
      const index = drugs.value.findIndex((d) => d.id === data.id)
      if (index !== -1) {
        drugs.value[index] = response.data
      }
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
      await fetchDrugs() // Refresh to get updated pagination
      ElMessage.success(t('drug.messages.deleteSuccess'))
    } catch (error: any) {
      if (error !== 'cancel') {
        ElMessage.error(t('drug.messages.deleteFailed'))
        console.error('Failed to delete drug:', error)
        throw error
      }
    }
  }

  const handlePageChange = (page: number) => {
    currentPage.value = page
    fetchDrugs()
  }

  const handleSizeChange = (size: number) => {
    pageSize.value = size
    currentPage.value = 1
    fetchDrugs()
  }

  return {
    loading,
    drugs,
    currentPage,
    pageSize,
    total,
    fetchDrugs,
    addDrug,
    updateDrug,
    deleteDrug,
    handlePageChange,
    handleSizeChange,
  }
}
