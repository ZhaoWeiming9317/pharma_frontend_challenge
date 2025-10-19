<template>
  <div class="audit-logs">
    <!-- Header -->
    <PageHeader :title="$t('audit.title')">
      <template #actions>
        <el-tag type="info"
          >{{ $t('audit.stats.total') }}: {{ auditLogs.logs.value.length }}</el-tag
        >
        <el-tag type="success">{{ $t('audit.stats.success') }}: {{ successCount }}</el-tag>
        <el-tag type="danger">{{ $t('audit.stats.failed') }}: {{ failedCount }}</el-tag>
      </template>
    </PageHeader>

    <!-- Filter Panel -->
    <FilterPanel @search="handleSearch" @reset="handleReset" />

    <!-- Audit Logs Table -->
    <AuditLogsTable
      :logs="auditLogs.logs.value"
      :loading="auditLogs.loading.value"
      :show-pagination="true"
      :current-page="auditLogs.currentPage.value"
      :page-size="auditLogs.pageSize.value"
      :total="auditLogs.total.value"
      @view-detail="handleViewDetail"
      @page-change="auditLogs.handlePageChange"
      @size-change="auditLogs.handleSizeChange"
    />

    <!-- Audit Log Detail Dialog -->
    <AuditLogDetailDialog v-model="detailState.visible.value" :log="detailState.log.value" />
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { PageHeader } from '@/components'
import { FilterPanel, AuditLogsTable, AuditLogDetailDialog, useAuditLogDetail } from './components'
import { useAuditLogs } from './useAuditLogs'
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
}
</style>
