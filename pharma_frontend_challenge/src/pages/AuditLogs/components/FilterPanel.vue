<template>
  <el-card class="filter-panel">
    <el-form :model="filters" inline>
      <el-form-item label="患者ID">
        <el-input
          v-model="filters.patientId"
          placeholder="输入患者ID"
          clearable
          style="width: 180px"
        />
      </el-form-item>

      <el-form-item label="药房ID">
        <el-input
          v-model="filters.pharmacyId"
          placeholder="输入药房ID"
          clearable
          style="width: 180px"
        />
      </el-form-item>

      <el-form-item label="状态">
        <el-select
          v-model="filters.status"
          placeholder="选择状态"
          clearable
          style="width: 150px"
        >
          <el-option label="成功" value="SUCCESS" />
          <el-option label="失败" value="FAILED" />
        </el-select>
      </el-form-item>

      <el-form-item label="开始日期">
        <el-date-picker
          v-model="filters.startDate"
          type="date"
          placeholder="选择开始日期"
          format="YYYY-MM-DD"
          value-format="YYYY-MM-DD"
          style="width: 180px"
        />
      </el-form-item>

      <el-form-item label="结束日期">
        <el-date-picker
          v-model="filters.endDate"
          type="date"
          placeholder="选择结束日期"
          format="YYYY-MM-DD"
          value-format="YYYY-MM-DD"
          style="width: 180px"
        />
      </el-form-item>

      <el-form-item>
        <el-button type="primary" @click="handleSearch">
          <el-icon><Search /></el-icon>
          搜索
        </el-button>
        <el-button @click="handleReset">
          <el-icon><RefreshLeft /></el-icon>
          重置
        </el-button>
      </el-form-item>
    </el-form>
  </el-card>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import { Search, RefreshLeft } from '@element-plus/icons-vue'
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

  :deep(.el-form) {
    .el-form-item {
      margin-bottom: 0;
    }
  }
}
</style>
