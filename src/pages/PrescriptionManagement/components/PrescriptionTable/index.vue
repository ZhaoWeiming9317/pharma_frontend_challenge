<template>
  <DataTable
    :data="prescriptions"
    :loading="loading"
    :show-pagination="showPagination"
    :current-page="currentPage"
    :page-size="pageSize"
    :total="total"
    :clickable-rows="true"
    @row-click="handleRowClick"
    @page-change="$emit('page-change', $event)"
    @size-change="$emit('size-change', $event)"
  >
    <el-table-column
      prop="id"
      :label="$t('prescription.prescriptionId')"
      min-width="140"
      sortable
    />
    <el-table-column prop="patientId" :label="$t('prescription.patientId')" min-width="120" />
    <el-table-column prop="patientName" :label="$t('prescription.patientName')" min-width="150" />
    <el-table-column prop="pharmacyId" :label="$t('prescription.pharmacyId')" min-width="120" />
    <el-table-column prop="status" :label="$t('prescription.status')" min-width="120" sortable>
      <template #default="{ row }">
        <el-tag :type="getStatusType(row.status)">
          {{ getStatusText(row.status) }}
        </el-tag>
      </template>
    </el-table-column>
    <el-table-column prop="createdAt" :label="$t('prescription.createdAt')" width="180" sortable />
    <el-table-column :label="$t('common.actions')" width="200" fixed="right">
      <template #default="{ row }">
        <el-button type="primary" link @click.stop="handleViewDetail(row)">
          <el-icon><View /></el-icon>
          {{ $t('common.viewDetail') }}
        </el-button>
        <el-button
          v-if="row.status === 'PENDING'"
          type="success"
          link
          @click.stop="handleFulfill(row)"
        >
          <el-icon><Check /></el-icon>
          {{ $t('common.execute') }}
        </el-button>
      </template>
    </el-table-column>
  </DataTable>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { DataTable } from '@/components'
import { View, Check } from '@element-plus/icons-vue'
import type { Prescription, PrescriptionStatus } from '@/types/prescription'

interface Props {
  prescriptions: Prescription[]
  loading?: boolean
  showPagination?: boolean
  currentPage?: number
  pageSize?: number
  total?: number
}

interface Emits {
  (e: 'view-detail', prescription: Prescription): void
  (e: 'fulfill', prescription: Prescription): void
  (e: 'page-change', page: number): void
  (e: 'size-change', size: number): void
}

withDefaults(defineProps<Props>(), {
  loading: false,
  showPagination: false,
  currentPage: 1,
  pageSize: 10,
  total: 0,
})

const emit = defineEmits<Emits>()

const { t } = useI18n()

const getStatusType = (status: PrescriptionStatus) => {
  const typeMap = {
    PENDING: 'warning',
    FULFILLED: 'success',
    FAILED: 'danger',
  }
  return typeMap[status] || 'info'
}

const getStatusText = (status: PrescriptionStatus) => {
  const textMap: Record<PrescriptionStatus, string> = {
    PENDING: t('prescription.statusPending'),
    FULFILLED: t('prescription.statusFulfilled'),
    FAILED: t('prescription.statusFailed'),
  }
  return textMap[status] || status
}

const handleRowClick = (row: Prescription) => {
  emit('view-detail', row)
}

const handleViewDetail = (row: Prescription) => {
  emit('view-detail', row)
}

const handleFulfill = (row: Prescription) => {
  emit('fulfill', row)
}
</script>
