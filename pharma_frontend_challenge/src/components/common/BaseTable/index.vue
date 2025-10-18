<template>
  <div class="base-table">
    <el-table
      :data="data"
      :loading="loading"
      :stripe="stripe"
      :border="border"
      :height="height"
      :max-height="maxHeight"
      :row-key="rowKey"
      :empty-text="emptyText"
      v-bind="$attrs"
      @selection-change="handleSelectionChange"
      @row-click="handleRowClick"
    >
      <slot />
    </el-table>

    <!-- Pagination -->
    <el-pagination
      v-if="showPagination && total > 0"
      class="base-table__pagination"
      :current-page="currentPage"
      :page-size="pageSize"
      :page-sizes="pageSizes"
      :total="total"
      :layout="paginationLayout"
      :background="true"
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
    />
  </div>
</template>

<script setup lang="ts">
import { useBaseTable } from './useBaseTable'
import type { BaseTableProps, BaseTableEmits } from './types'
import { baseTableDefaultProps } from './types'

const props = withDefaults(defineProps<BaseTableProps>(), baseTableDefaultProps)

const emit = defineEmits<BaseTableEmits>()

const { handleSelectionChange, handleRowClick, handleCurrentChange, handleSizeChange } =
  useBaseTable(emit)
</script>

<style scoped lang="scss">
@import './styles.scss';
</style>
