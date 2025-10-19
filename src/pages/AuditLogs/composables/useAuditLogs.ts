/**
 * Audit logs management composable
 */

import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import { auditApi } from '@/api'
import type { AuditLog, AuditLogFilter } from '@/types/audit'

export const useAuditLogs = () => {
  const loading = ref(false)
  const logs = ref<AuditLog[]>([])
  const currentFilters = ref<AuditLogFilter>({})

  const fetchAuditLogs = async (filters?: AuditLogFilter) => {
    loading.value = true
    currentFilters.value = filters || {}
    
    try {
      const response = await auditApi.getAuditLogs(filters)
      logs.value = response.data
    } catch (error) {
      ElMessage.error('加载审计日志失败')
      console.error('Failed to fetch audit logs:', error)
    } finally {
      loading.value = false
    }
  }

  const resetFilters = () => {
    currentFilters.value = {}
    fetchAuditLogs()
  }

  return {
    loading,
    logs,
    currentFilters,
    fetchAuditLogs,
    resetFilters,
  }
}
