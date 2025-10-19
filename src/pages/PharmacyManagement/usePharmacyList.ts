/**
 * Pharmacy list management composable
 */

import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import { pharmacyApi } from '@/api'
import type { PharmacyListItem, Pharmacy } from '@/types/pharmacy'

export const usePharmacyList = () => {
  const loading = ref(false)
  const pharmacies = ref<PharmacyListItem[]>([])

  const fetchPharmacies = async () => {
    loading.value = true
    try {
      const response = await pharmacyApi.getPharmacies()
      pharmacies.value = response.data
    } catch (error) {
      ElMessage.error('加载药房列表失败')
      console.error('Failed to fetch pharmacies:', error)
    } finally {
      loading.value = false
    }
  }

  return {
    loading,
    pharmacies,
    fetchPharmacies,
  }
}
