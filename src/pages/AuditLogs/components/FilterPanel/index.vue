<template>
  <el-card class="filter-panel" shadow="never">
    <el-form :model="filters" inline class="filter-form">
      <el-form-item :label="$t('audit.filter.patientId')">
        <el-input
          v-model="filters.patientId"
          :placeholder="$t('audit.filter.patientId')"
          clearable
          style="width: 200px"
        />
      </el-form-item>

      <el-form-item :label="$t('audit.filter.pharmacyId')">
        <el-input
          v-model="filters.pharmacyId"
          :placeholder="$t('audit.filter.pharmacyId')"
          clearable
          style="width: 200px"
        />
      </el-form-item>

      <el-form-item :label="$t('audit.filter.status')">
        <el-select
          v-model="filters.status"
          :placeholder="$t('audit.filter.status')"
          clearable
          style="width: 150px"
        >
          <el-option :label="$t('audit.filter.statusSuccess')" value="SUCCESS" />
          <el-option :label="$t('audit.filter.statusFailed')" value="FAILED" />
        </el-select>
      </el-form-item>

      <el-form-item :label="$t('common.startDate')">
        <el-date-picker
          v-model="filters.startDate"
          type="date"
          :placeholder="$t('common.startDate')"
          format="YYYY-MM-DD"
          value-format="YYYY-MM-DD"
          style="width: 180px"
        />
      </el-form-item>

      <el-form-item :label="$t('common.endDate')">
        <el-date-picker
          v-model="filters.endDate"
          type="date"
          :placeholder="$t('common.endDate')"
          format="YYYY-MM-DD"
          value-format="YYYY-MM-DD"
          style="width: 180px"
        />
      </el-form-item>

      <el-form-item>
        <el-button type="primary" @click="handleSearch">
          <el-icon><Search /></el-icon>
          {{ $t('common.search') }}
        </el-button>
        <el-button @click="handleReset">
          <el-icon><RefreshLeft /></el-icon>
          {{ $t('common.reset') }}
        </el-button>
      </el-form-item>
    </el-form>
  </el-card>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import { Search, RefreshLeft, Filter, User, Shop } from '@element-plus/icons-vue'
import type { AuditLogFilter } from '@/types/audit'

interface Emits {
  (e: 'search', filters: AuditLogFilter): void
  (e: 'reset'): void
}

const emit = defineEmits<Emits>()

const filters = reactive<AuditLogFilter>({
  patientId: '',
  pharmacyId: '',
  status: undefined,
  startDate: '',
  endDate: '',
})

const handleSearch = () => {
  const activeFilters: AuditLogFilter = {}
  
  if (filters.patientId) activeFilters.patientId = filters.patientId
  if (filters.pharmacyId) activeFilters.pharmacyId = filters.pharmacyId
  if (filters.status) activeFilters.status = filters.status
  if (filters.startDate) activeFilters.startDate = filters.startDate
  if (filters.endDate) activeFilters.endDate = filters.endDate
  
  emit('search', activeFilters)
}

const handleReset = () => {
  filters.patientId = ''
  filters.pharmacyId = ''
  filters.status = undefined
  filters.startDate = ''
  filters.endDate = ''
  emit('reset')
}
</script>

<style scoped lang="scss">
.filter-panel {
  margin-bottom: 20px;

  :deep(.el-form-item) {
    margin-bottom: 16px;
    margin-right: 16px;
  }
}
</style>
