/**
 * Prescription detail management composable
 */

import { ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { prescriptionApi } from '@/api'
import type { Prescription, PrescriptionDetail } from '@/types/prescription'

export const usePrescriptionDetail = () => {
  const visible = ref(false)
  const loading = ref(false)
  const fulfilling = ref(false)
  const prescription = ref<PrescriptionDetail | null>(null)

  /**
   * Fetch prescription detail by ID
   * @param id - Prescription ID
   */
  const fetchPrescriptionDetail = async (id: string) => {
    loading.value = true
    try {
      const response = await prescriptionApi.getPrescriptionById(id)
      prescription.value = response.data
    } catch (error) {
      ElMessage.error('加载处方详情失败')
      console.error('Failed to fetch prescription detail:', error)
    } finally {
      loading.value = false
    }
  }

  /**
   * Open dialog and fetch prescription detail
   * @param item - Prescription item to view
   */
  const open = async (item: Prescription) => {
    visible.value = true
    await fetchPrescriptionDetail(item.id)
  }

  /**
   * Close dialog and reset state
   */
  const close = () => {
    visible.value = false
    prescription.value = null
  }

  /**
   * Fulfill prescription with confirmation
   * @param id - Prescription ID
   * @param onSuccess - Callback on successful fulfillment
   * @param onError - Callback on fulfillment error with error messages
   */
  const fulfillPrescription = async (
    id: string,
    onSuccess?: () => void,
    onError?: (errors: string[]) => void,
  ) => {
    try {
      await ElMessageBox.confirm('确认要执行此处方吗？', '确认操作', {
        confirmButtonText: '确认',
        cancelButtonText: '取消',
        type: 'warning',
      })

      fulfilling.value = true
      const response = await prescriptionApi.fulfillPrescription(id)

      if (response.data.success) {
        ElMessage.success('处方执行成功')
        onSuccess?.()
        close()
      } else {
        ElMessage.error('处方执行失败')
        onError?.(response.data.errors || [])
      }
    } catch (error: any) {
      if (error !== 'cancel') {
        ElMessage.error('处方执行失败')
        console.error('Failed to fulfill prescription:', error)
      }
    } finally {
      fulfilling.value = false
    }
  }

  return {
    visible,
    loading,
    fulfilling,
    prescription,
    open,
    close,
    fulfillPrescription,
  }
}
