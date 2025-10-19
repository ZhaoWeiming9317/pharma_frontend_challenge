<template>
  <DataTable
    :data="pharmacies"
    :loading="loading"
    :clickable-rows="true"
    @row-click="handleRowClick"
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
