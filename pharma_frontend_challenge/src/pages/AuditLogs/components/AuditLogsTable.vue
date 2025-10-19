<template>
  <el-card class="table-card">
    <el-table
      v-loading="loading"
      :data="logs"
      stripe
      style="width: 100%"
      @row-click="handleRowClick"
      :row-style="{ cursor: 'pointer' }"
    >
      <el-table-column prop="id" label="日志ID" width="120" sortable />
      <el-table-column prop="prescriptionId" label="处方ID" width="120" sortable />
      <el-table-column prop="patientId" label="患者ID" width="120" />
      <el-table-column prop="pharmacyId" label="药房ID" width="120" />
      <el-table-column prop="status" label="状态" width="100" sortable>
        <template #default="{ row }">
          <el-tag :type="row.status === 'SUCCESS' ? 'success' : 'danger'">
            {{ row.status === 'SUCCESS' ? '成功' : '失败' }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="createdAt" label="创建时间" width="180" sortable />
      <el-table-column label="操作" width="150" fixed="right">
        <template #default="{ row }">
          <el-button type="primary" link @click.stop="handleViewDetail(row)">
            <el-icon><View /></el-icon>
            查看详情
          </el-button>
        </template>
      </el-table-column>
    </el-table>
  </el-card>
</template>

<script setup lang="ts">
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

<style scoped lang="scss">
.table-card {
  :deep(.el-table) {
    font-size: 14px;

    .el-table__header th {
      background-color: #f5f7fa;
      color: #606266;
      font-weight: 600;
    }

    .el-table__row {
      &:hover {
        background-color: #f5f7fa;
      }
    }
  }
}
</style>
