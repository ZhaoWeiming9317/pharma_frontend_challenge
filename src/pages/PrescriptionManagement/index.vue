<template>
  <div class="prescription-management">
    <!-- Header -->
    <PageHeader :title="$t('prescription.title')">
      <template #actions>
        <el-tag type="warning">{{ $t('prescription.stats.pending') }}: {{ pendingCount }}</el-tag>
        <el-tag type="success"
          >{{ $t('prescription.stats.fulfilled') }}: {{ fulfilledCount }}</el-tag
        >
        <el-tag type="danger">{{ $t('prescription.stats.failed') }}: {{ failedCount }}</el-tag>
      </template>
    </PageHeader>

    <!-- Prescription List Table -->
    <PrescriptionTable
      :prescriptions="prescriptionList.prescriptions.value"
      :loading="prescriptionList.loading.value"
      :show-pagination="true"
      :current-page="prescriptionList.currentPage.value"
      :page-size="prescriptionList.pageSize.value"
      :total="prescriptionList.total.value"
      @view-detail="handleViewDetail"
      @fulfill="handleFulfill"
      @page-change="prescriptionList.handlePageChange"
      @size-change="prescriptionList.handleSizeChange"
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
import { PageHeader } from '@/components'
import { PrescriptionTable, PrescriptionDetailDialog, usePrescriptionDetail } from './components'
import { usePrescriptionList } from './usePrescriptionList'
import { usePrescriptionStore } from '@/stores'
import type { Prescription, PrescriptionDetail } from '@/types/prescription'

// Composables (page-level data management)
const prescriptionList = usePrescriptionList()
const detailState = usePrescriptionDetail()

// Store (business logic only)
const prescriptionStore = usePrescriptionStore()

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
  await prescriptionStore.fulfillPrescription(
    prescription.id,
    () => {
      // On success - update status and refresh list
      prescriptionList.updatePrescriptionStatus(prescription.id, 'FULFILLED')
      prescriptionList.fetchPrescriptions()
    },
    (errors: string[]) => {
      // On error - update status
      prescriptionList.updatePrescriptionStatus(prescription.id, 'FAILED')
      console.error('Fulfillment errors:', errors)
    },
  )
}

const handleFulfillFromDialog = async (prescription: PrescriptionDetail) => {
  await prescriptionStore.fulfillPrescription(
    prescription.id,
    () => {
      // On success - update status and refresh list
      prescriptionList.updatePrescriptionStatus(prescription.id, 'FULFILLED')
      prescriptionList.fetchPrescriptions()
    },
    (errors: string[]) => {
      // On error - update status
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
}
</style>
