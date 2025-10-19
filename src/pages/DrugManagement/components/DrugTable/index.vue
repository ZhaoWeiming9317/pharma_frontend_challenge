<template>
  <DataTable
    :data="drugs"
    :loading="loading"
    :show-pagination="showPagination"
    :current-page="currentPage"
    :page-size="pageSize"
    :total="total"
    :default-sort="{ prop: 'id', order: 'ascending' }"
    @page-change="$emit('page-change', $event)"
    @size-change="$emit('size-change', $event)"
  >
    <el-table-column prop="id" :label="$t('drug.drugId')" min-width="100" sortable />
    <el-table-column prop="name" :label="$t('drug.drugName')" min-width="150" sortable />
    <el-table-column prop="manufacturer" :label="$t('drug.manufacturer')" min-width="150" />
    <el-table-column prop="batch" :label="$t('drug.batch')" min-width="120" />
    <el-table-column prop="expiry" :label="$t('drug.expiryDate')" min-width="120" sortable>
      <template #default="{ row }">
        <el-tag :type="isExpired(row.expiry) ? 'danger' : 'success'">
          {{ row.expiry }}
        </el-tag>
      </template>
    </el-table-column>
    <el-table-column prop="stock" :label="$t('drug.stock')" min-width="100" sortable>
      <template #default="{ row }">
        <el-tag :type="row.stock < 50 ? 'warning' : 'info'">
          {{ row.stock }}
        </el-tag>
      </template>
    </el-table-column>
    <el-table-column prop="limit" :label="$t('drug.limit')" min-width="120" sortable />
    <el-table-column :label="$t('drug.status')" min-width="100">
      <template #default="{ row }">
        <el-tag v-if="isExpired(row.expiry)" type="danger">{{ $t('drug.expired') }}</el-tag>
        <el-tag v-else type="success">{{ $t('drug.normal') }}</el-tag>
      </template>
    </el-table-column>
    <el-table-column :label="$t('common.actions')" width="180" fixed="right">
      <template #default="{ row }">
        <el-button type="primary" link @click="handleEdit(row)">
          <el-icon><Edit /></el-icon>
          {{ $t('common.edit') }}
        </el-button>
        <el-button type="danger" link @click="handleDelete(row)">
          <el-icon><Delete /></el-icon>
          {{ $t('common.delete') }}
        </el-button>
      </template>
    </el-table-column>
  </DataTable>
</template>

<script setup lang="ts">
import { Edit, Delete } from '@element-plus/icons-vue'
import { DataTable } from '@/components'
import type { Drug } from '@/types/drug'

interface Props {
  drugs: Drug[]
  loading?: boolean
  showPagination?: boolean
  currentPage?: number
  pageSize?: number
  total?: number
}

interface Emits {
  (e: 'edit', drug: Drug): void
  (e: 'delete', drug: Drug): void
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

const isExpired = (expiryDate: string): boolean => {
  return new Date(expiryDate) < new Date()
}

const handleEdit = (drug: Drug) => {
  emit('edit', drug)
}

const handleDelete = (drug: Drug) => {
  emit('delete', drug)
}
</script>
