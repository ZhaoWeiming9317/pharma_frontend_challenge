/**
 * Drug list management composable
 * Similar to React custom hooks
 */

import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import { drugApi } from '@/api'
import type { Drug, CreateDrugDto } from '@/types/drug'

export const useDrugList = () => {
  const loading = ref(false)
  const drugs = ref<Drug[]>([])

  const fetchDrugs = async () => {
    loading.value = true
    try {
      const response = await drugApi.getDrugs()
      drugs.value = response.data
    } catch (error) {
      ElMessage.error('加载药品列表失败')
      console.error('Failed to fetch drugs:', error)
    } finally {
      loading.value = false
    }
  }

  const addDrug = async (data: CreateDrugDto) => {
    try {
      const response = await drugApi.createDrug(data)
      drugs.value.push(response.data)
      ElMessage.success('药品添加成功')
      return response.data
    } catch (error) {
      ElMessage.error('添加药品失败')
      console.error('Failed to add drug:', error)
      throw error
    }
  }

  return {
    loading,
    drugs,
    fetchDrugs,
    addDrug,
  }
}
