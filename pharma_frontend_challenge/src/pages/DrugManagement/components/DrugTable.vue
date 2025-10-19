<template>
  <DataTable
    :data="drugs"
    :loading="loading"
    :default-sort="{ prop: 'id', order: 'ascending' }"
  >
    <el-table-column prop="id" :label="$t('drug.drugId')" width="100" sortable />
    <el-table-column prop="name" :label="$t('drug.drugName')" width="150" sortable />
    <el-table-column prop="manufacturer" :label="$t('drug.manufacturer')" width="150" />
    <el-table-column prop="batch" :label="$t('drug.batch')" width="120" />
    <el-table-column prop="expiry" :label="$t('drug.expiryDate')" width="120" sortable>
      <template #default="{ row }">
        <el-tag :type="isExpired(row.expiry) ? 'danger' : 'success'">
          {{ row.expiry }}
        </el-tag>
      </template>
    </el-table-column>
    <el-table-column prop="stock" :label="$t('drug.stock')" width="100" sortable>
      <template #default="{ row }">
        <el-tag :type="row.stock < 50 ? 'warning' : 'info'">
          {{ row.stock }}
        </el-tag>
      </template>
    </el-table-column>
    <el-table-column prop="limit" :label="$t('drug.limit')" width="120" sortable />
    <el-table-column :label="$t('drug.status')" width="100">
      <template #default="{ row }">
        <el-tag v-if="isExpired(row.expiry)" type="danger">{{ $t('drug.expired') }}</el-tag>
        <el-tag v-else type="success">{{ $t('drug.normal') }}</el-tag>
      </template>
    </el-table-column>
  </DataTable>
</template>

<script setup lang="ts">
import { DataTable } from '@/components/common'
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
