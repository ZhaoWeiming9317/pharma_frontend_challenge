<template>
  <div class="audit-logs">
    <!-- Header -->
    <el-card class="header-card">
      <div class="header-content">
        <h2>审计日志 / Audit Logs</h2>
        <div class="stats">
          <el-tag type="info">总记录: {{ auditLogs.logs.value.length }}</el-tag>
          <el-tag type="success">成功: {{ successCount }}</el-tag>
          <el-tag type="danger">失败: {{ failedCount }}</el-tag>
        </div>
      </div>
    </el-card>

    <!-- Filter Panel -->
    <FilterPanel @search="handleSearch" @reset="handleReset" />

    <!-- Audit Logs Table -->
    <AuditLogsTable
      :logs="auditLogs.logs.value"
      :loading="auditLogs.loading.value"
      @view-detail="handleViewDetail"
    />

    <!-- Audit Log Detail Dialog -->
    <AuditLogDetailDialog
      v-model="detailState.visible.value"
      :log="detailState.log.value"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { FilterPanel, AuditLogsTable, AuditLogDetailDialog } from './components'
import { useAuditLogs, useAuditLogDetail } from './composables'
import type { AuditLog, AuditLogFilter } from '@/types/audit'

// Composables
const auditLogs = useAuditLogs()
const detailState = useAuditLogDetail()

// Computed stats
const successCount = computed(
  () => auditLogs.logs.value.filter((log) => log.status === 'SUCCESS').length,
)

const failedCount = computed(
  () => auditLogs.logs.value.filter((log) => log.status === 'FAILED').length,
)

// Handlers
const handleSearch = (filters: AuditLogFilter) => {
  auditLogs.fetchAuditLogs(filters)
}

const handleReset = () => {
  auditLogs.resetFilters()
}

const handleViewDetail = (log: AuditLog) => {
  detailState.open(log)
}

// Lifecycle
onMounted(() => {
  auditLogs.fetchAuditLogs()
})
</script>

<style scoped lang="scss">
.audit-logs {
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
