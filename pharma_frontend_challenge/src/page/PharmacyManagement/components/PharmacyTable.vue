<template>
  <el-card class="table-card">
    <el-table
      v-loading="loading"
      :data="pharmacies"
      stripe
      style="width: 100%"
      @row-click="handleRowClick"
      :row-style="{ cursor: 'pointer' }"
    >
      <el-table-column prop="id" label="药房ID" width="150" sortable />
      <el-table-column prop="name" label="药房名称" sortable />
      <el-table-column label="操作" width="150">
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
import type { PharmacyListItem } from '@/types/pharmacy'

interface Props {
  pharmacies: PharmacyListItem[]
  loading?: boolean
}

interface Emits {
  (e: 'view-detail', pharmacy: PharmacyListItem): void
}

withDefaults(defineProps<Props>(), {
  loading: false,
})

const emit = defineEmits<Emits>()

const handleRowClick = (row: PharmacyListItem) => {
  emit('view-detail', row)
}

const handleViewDetail = (row: PharmacyListItem) => {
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
