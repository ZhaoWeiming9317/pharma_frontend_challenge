<template>
  <el-card class="table-card">
    <el-table
      v-loading="loading"
      :data="drugs"
      stripe
      style="width: 100%"
      :default-sort="{ prop: 'id', order: 'ascending' }"
    >
      <el-table-column prop="id" label="药品ID" width="100" sortable />
      <el-table-column prop="name" label="药品名称" width="150" sortable />
      <el-table-column prop="manufacturer" label="制造商" width="150" />
      <el-table-column prop="batch" label="批次号" width="120" />
      <el-table-column prop="expiry" label="过期日期" width="120" sortable>
        <template #default="{ row }">
          <el-tag :type="isExpired(row.expiry) ? 'danger' : 'success'">
            {{ row.expiry }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="stock" label="库存" width="100" sortable>
        <template #default="{ row }">
          <el-tag :type="row.stock < 50 ? 'warning' : 'info'">
            {{ row.stock }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="limit" label="每药房限额" width="120" sortable />
      <el-table-column label="状态" width="100">
        <template #default="{ row }">
          <el-tag v-if="isExpired(row.expiry)" type="danger">已过期</el-tag>
          <el-tag v-else type="success">正常</el-tag>
        </template>
      </el-table-column>
    </el-table>
  </el-card>
</template>

<script setup lang="ts">
import type { Drug } from '@/types/drug'

interface Props {
  drugs: Drug[]
  loading?: boolean
}

withDefaults(defineProps<Props>(), {
  loading: false,
})

const isExpired = (expiryDate: string): boolean => {
  return new Date(expiryDate) < new Date()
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
  }
}
</style>
