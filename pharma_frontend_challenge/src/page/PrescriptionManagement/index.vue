<template>
  <div class="prescription-management">
    <!-- Header -->
    <el-card class="header-card">
      <div class="header-content">
        <h2>处方管理 / Prescription Management</h2>
        <div class="stats">
          <el-tag type="warning">待处理: {{ pendingCount }}</el-tag>
          <el-tag type="success">已完成: {{ fulfilledCount }}</el-tag>
          <el-tag type="danger">失败: {{ failedCount }}</el-tag>
        </div>
      </div>
    </el-card>

    <!-- Prescription List Table -->
    <PrescriptionTable
      :prescriptions="prescriptionList.prescriptions.value"
      :loading="prescriptionList.loading.value"
      @view-detail="handleViewDetail"
      @fulfill="handleFulfill"
    />

    <!-- Prescription Detail Dialog -->
    <PrescriptionDetailDialog
      v-model="detailState.visible.value"
      :prescription="detailState.prescription.value"
      :loading="detailState.loading.value"
      :fulfilling="detailState.fulfilling.value"
      @fulfill="handleFulfillFromDialog"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { PrescriptionTable, PrescriptionDetailDialog } from './components'
import { usePrescriptionList, usePrescriptionDetail } from './composables'
import type { Prescription, PrescriptionDetail } from '@/types/prescription'

// Composables
const prescriptionList = usePrescriptionList()
const detailState = usePrescriptionDetail()

// Computed stats
const pendingCount = computed(
  () => prescriptionList.prescriptions.value.filter((p) => p.status === 'PENDING').length,
)

const fulfilledCount = computed(
  () => prescriptionList.prescriptions.value.filter((p) => p.status === 'FULFILLED').length,
)

const failedCount = computed(
  () => prescriptionList.prescriptions.value.filter((p) => p.status === 'FAILED').length,
)

// Handlers
const handleViewDetail = async (prescription: Prescription) => {
  await detailState.open(prescription)
}

const handleFulfill = async (prescription: Prescription) => {
  await detailState.fulfillPrescription(
    prescription.id,
    () => {
      // On success
      prescriptionList.updatePrescriptionStatus(prescription.id, 'FULFILLED')
      prescriptionList.fetchPrescriptions()
    },
    (errors) => {
      // On error
      prescriptionList.updatePrescriptionStatus(prescription.id, 'FAILED')
      console.error('Fulfillment errors:', errors)
    },
  )
}

const handleFulfillFromDialog = async (prescription: PrescriptionDetail) => {
  await detailState.fulfillPrescription(
    prescription.id,
    () => {
      // On success
      prescriptionList.updatePrescriptionStatus(prescription.id, 'FULFILLED')
      prescriptionList.fetchPrescriptions()
    },
    (errors) => {
      // On error
      prescriptionList.updatePrescriptionStatus(prescription.id, 'FAILED')
      console.error('Fulfillment errors:', errors)
    },
  )
}

// Lifecycle
onMounted(() => {
  prescriptionList.fetchPrescriptions()
})
</script>

<style scoped lang="scss">
.prescription-management {
  padding: 20px;
  background-color: #f5f7fa;
  min-height: 100vh;

  .header-card {
    margin-bottom: 20px;

    .header-content {
      display: flex;
      justify-content: space-between;
      align-items: center;

      h2 {
        margin: 0;
        font-size: 24px;
        color: #303133;
      }

      .stats {
        display: flex;
        gap: 12px;
      }
    }
  }
}
</style>
