/**
 * Prescription Store - Business logic for prescription validation and fulfillment
 *
 * This store DOES NOT manage prescription list data (that's in page-level composables).
 * It only provides reusable business logic for prescription processing.
 */

import { ref } from 'vue'
import { defineStore } from 'pinia'
import { ElMessage, ElMessageBox } from 'element-plus'
import { prescriptionApi } from '@/api'
import type { PrescriptionDetail } from '@/types/prescription'
import { useDrugStore } from './useDrugStore'
import { usePharmacyStore } from './usePharmacyStore'

export const usePrescriptionStore = defineStore('prescription', () => {
  const fulfilling = ref(false)

  /**
   * Validate prescription against business rules
   * Checks: drug expiry, pharmacy allocation limits
   */
  const validatePrescription = async (
    prescription: PrescriptionDetail,
  ): Promise<{ valid: boolean; errors: string[] }> => {
    const drugStore = useDrugStore()
    const pharmacyStore = usePharmacyStore()
    const errors: string[] = []

    if (!prescription.drugsDetail) {
      return { valid: true, errors: [] }
    }

    for (const drug of prescription.drugsDetail) {
      // Check if drug is expired
      const drugData = await drugStore.getDrugById(drug.drugId)
      if (drugData && drugStore.isDrugExpired(drugData.expiry)) {
        errors.push(`药品 ${drug.drugName} (${drug.drugId}) 已过期`)
      }

      // Check if exceeds pharmacy allocation
      const withinLimit = await pharmacyStore.checkAllocationLimit(
        prescription.pharmacyId,
        drug.drugId,
        drug.dosage,
      )
      if (!withinLimit) {
        errors.push(`药品 ${drug.drugName} (${drug.drugId}) 超出药房限额`)
      }

      // Check stock availability
      if (drugData && !drugStore.checkStock(drugData.stock, drug.dosage)) {
        errors.push(`药品 ${drug.drugName} (${drug.drugId}) 库存不足`)
      }
    }

    return {
      valid: errors.length === 0,
      errors,
    }
  }

  /**
   * Fulfill prescription with validation
   * Shows confirmation dialog and handles API call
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

      // Interceptor has already handled error display
      if (response.data.success) {
        ElMessage.success('处方执行成功')
        onSuccess?.()
      } else {
        // Error already shown by interceptor, just call callback
        onError?.(response.data.errors || [])
      }
    } catch (error: any) {
      // Error already shown by interceptor
      if (error !== 'cancel') {
        const errors = error.response?.data?.errors || []
        onError?.(errors)
      }
    } finally {
      fulfilling.value = false
    }
  }

  return {
    // State (only for fulfillment process)
    fulfilling,

    // Business logic methods
    validatePrescription,
    fulfillPrescription,
  }
})
