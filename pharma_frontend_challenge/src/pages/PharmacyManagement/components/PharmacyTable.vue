<template>
  <DataTable
    :data="pharmacies"
    :loading="loading"
    :clickable-rows="true"
    @row-click="handleRowClick"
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
  </DataTable>
</template>

<script setup lang="ts">
import { DataTable } from '@/components/common'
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
