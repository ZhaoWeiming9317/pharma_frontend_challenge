<template>
  <el-card class="table-card">
    <el-table
      v-loading="loading"
      :data="prescriptions"
      stripe
      style="width: 100%"
      @row-click="handleRowClick"
      :row-style="{ cursor: 'pointer' }"
    >
      <el-table-column prop="id" label="处方ID" width="120" sortable />
      <el-table-column prop="patientId" label="患者ID" width="120" />
      <el-table-column prop="patientName" label="患者姓名" width="150" />
      <el-table-column prop="pharmacyId" label="药房ID" width="120" />
      <el-table-column prop="status" label="状态" width="120" sortable>
        <template #default="{ row }">
          <el-tag :type="getStatusType(row.status)">
            {{ getStatusText(row.status) }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="createdAt" label="创建时间" width="180" sortable />
      <el-table-column label="操作" width="200" fixed="right">
        <template #default="{ row }">
          <el-button type="primary" link @click.stop="handleViewDetail(row)">
            <el-icon><View /></el-icon>
            查看详情
          </el-button>
          <el-button
            v-if="row.status === 'PENDING'"
            type="success"
            link
            @click.stop="handleFulfill(row)"
          >
            <el-icon><Check /></el-icon>
            执行
          </el-button>
        </template>
      </el-table-column>
    </el-table>
  </el-card>
</template>

<script setup lang="ts">
import { View, Check } from '@element-plus/icons-vue'
import type { Prescription, PrescriptionStatus } from '@/types/prescription'

interface Props {
  prescriptions: Prescription[]
  loading?: boolean
}

interface Emits {
  (e: 'view-detail', prescription: Prescription): void
  (e: 'fulfill', prescription: Prescription): void
}

withDefaults(defineProps<Props>(), {
  loading: false,
})

const emit = defineEmits<Emits>()

const getStatusType = (status: PrescriptionStatus) => {
  const typeMap = {
    PENDING: 'warning',
    FULFILLED: 'success',
    FAILED: 'danger',
  }
  return typeMap[status] || 'info'
}

const getStatusText = (status: PrescriptionStatus) => {
  const textMap = {
    PENDING: '待处理',
    FULFILLED: '已完成',
    FAILED: '失败',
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
