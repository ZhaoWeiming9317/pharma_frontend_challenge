<template>
  <DataTable
    :data="logs"
    :loading="loading"
    :clickable-rows="true"
    @row-click="handleRowClick"
  >
    <el-table-column prop="id" :label="$t('audit.logId')" min-width="120" sortable />
    <el-table-column prop="prescriptionId" :label="$t('audit.prescriptionId')" min-width="140" sortable />
    <el-table-column prop="patientId" :label="$t('audit.patientId')" min-width="120" />
    <el-table-column prop="pharmacyId" :label="$t('audit.pharmacyId')" min-width="120" />
    <el-table-column prop="status" :label="$t('audit.status')" min-width="100" sortable>
      <template #default="{ row }">
        <el-tag :type="row.status === 'SUCCESS' ? 'success' : 'danger'">
          {{ row.status === 'SUCCESS' ? $t('audit.statusSuccess') : $t('audit.statusFailed') }}
        </el-tag>
      </template>
    </el-table-column>
    <el-table-column prop="createdAt" :label="$t('audit.createdAt')" width="180" sortable />
    <el-table-column :label="$t('common.actions')" width="150" fixed="right">
      <template #default="{ row }">
        <el-button type="primary" link @click.stop="handleViewDetail(row)">
          <el-icon><View /></el-icon>
          {{ $t('common.viewDetail') }}
        </el-button>
      </template>
    </el-table-column>
  </DataTable>
</template>

<script setup lang="ts">
import { DataTable } from '@/components'
import { View } from '@element-plus/icons-vue'
import type { AuditLog } from '@/types/audit'

interface Props {
  logs: AuditLog[]
  loading?: boolean
}

interface Emits {
  (e: 'view-detail', log: AuditLog): void
}

withDefaults(defineProps<Props>(), {
  loading: false,
})

const emit = defineEmits<Emits>()

const handleRowClick = (row: AuditLog) => {
  emit('view-detail', row)
}

const handleViewDetail = (row: AuditLog) => {
  emit('view-detail', row)
}
</script>
