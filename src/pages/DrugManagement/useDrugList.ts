/**
 * Drug list management composable
 * Similar to React custom hooks
 */

import { ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { drugApi } from '@/api'
import type { Drug, CreateDrugDto, UpdateDrugDto } from '@/types/drug'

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

  const updateDrug = async (data: UpdateDrugDto) => {
    try {
      const response = await drugApi.updateDrug(data.id, data)
      const index = drugs.value.findIndex((d) => d.id === data.id)
      if (index !== -1) {
        drugs.value[index] = response.data
      }
      ElMessage.success('药品更新成功')
      return response.data
    } catch (error) {
      ElMessage.error('更新药品失败')
      console.error('Failed to update drug:', error)
      throw error
    }
  }

  const deleteDrug = async (id: string) => {
    try {
      await ElMessageBox.confirm('确定要删除这个药品吗？', '警告', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })

      await drugApi.deleteDrug(id)
      drugs.value = drugs.value.filter((d) => d.id !== id)
      ElMessage.success('药品删除成功')
    } catch (error: any) {
      if (error !== 'cancel') {
        ElMessage.error('删除药品失败')
        console.error('Failed to delete drug:', error)
        throw error
      }
    }
  }

  return {
    loading,
    drugs,
    fetchDrugs,
    addDrug,
    updateDrug,
    deleteDrug,
  }
}
