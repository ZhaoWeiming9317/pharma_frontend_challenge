/**
 * Prescription list management composable
 */

import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import { prescriptionApi } from '@/api'
import type { Prescription } from '@/types/prescription'

export const usePrescriptionList = () => {
  const loading = ref(false)
  const prescriptions = ref<Prescription[]>([])

  const fetchPrescriptions = async () => {
    loading.value = true
    try {
      const response = await prescriptionApi.getPrescriptions()
      prescriptions.value = response.data
    } catch (error) {
      ElMessage.error('加载处方列表失败')
      console.error('Failed to fetch prescriptions:', error)
    } finally {
      loading.value = false
    }
  }

  const updatePrescriptionStatus = (id: string, status: 'FULFILLED' | 'FAILED') => {
    const prescription = prescriptions.value.find((p) => p.id === id)
    if (prescription) {
      prescription.status = status
    }
  }

  return {
    loading,
    prescriptions,
    fetchPrescriptions,
    updatePrescriptionStatus,
  }
}
