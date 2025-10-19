<template>
  <DataTable
    :data="pharmacies"
    :loading="loading"
    :show-pagination="showPagination"
    :current-page="currentPage"
    :page-size="pageSize"
    :total="total"
    :clickable-rows="true"
    @row-click="handleRowClick"
    @page-change="$emit('page-change', $event)"
    @size-change="$emit('size-change', $event)"
  >
    <el-table-column prop="id" :label="$t('pharmacy.pharmacyId')" min-width="150" sortable />
    <el-table-column prop="name" :label="$t('pharmacy.pharmacyName')" min-width="200" />
    <el-table-column :label="$t('common.actions')" width="180" fixed="right">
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
import type { PharmacyListItem } from '@/types/pharmacy'

interface Props {
  pharmacies: PharmacyListItem[]
  loading?: boolean
  showPagination?: boolean
  currentPage?: number
  pageSize?: number
  total?: number
}

interface Emits {
  (e: 'view-detail', pharmacy: PharmacyListItem): void
  (e: 'page-change', page: number): void
  (e: 'size-change', size: number): void
}

withDefaults(defineProps<Props>(), {
  loading: false,
  showPagination: false,
  currentPage: 1,
  pageSize: 10,
  total: 0,
})

const emit = defineEmits<Emits>()

const handleRowClick = (row: PharmacyListItem) => {
  emit('view-detail', row)
}

const handleViewDetail = (row: PharmacyListItem) => {
  emit('view-detail', row)
}
</script>
