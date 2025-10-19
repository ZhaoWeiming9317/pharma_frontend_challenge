/**
 * Audit log detail management composable
 */

import { ref } from 'vue'
import type { AuditLog } from '@/types/audit'

export const useAuditLogDetail = () => {
  const visible = ref(false)
  const log = ref<AuditLog | null>(null)

  const open = (auditLog: AuditLog) => {
    log.value = auditLog
    visible.value = true
  }

  const close = () => {
    visible.value = false
    log.value = null
  }

  return {
    visible,
    log,
    open,
    close,
  }
}
