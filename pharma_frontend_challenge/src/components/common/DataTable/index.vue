<template>
  <el-card
    v-if="showCard"
    class="data-table"
    :shadow="cardShadow"
    :body-style="cardBodyStyle"
  >
    <el-table
      :data="data"
      :loading="loading"
      :stripe="stripe"
      :border="border"
      :height="height"
      :max-height="maxHeight"
      :row-key="rowKey"
      :empty-text="emptyText"
      :highlight-current-row="highlightCurrentRow"
      :row-style="clickableRows ? { cursor: 'pointer' } : undefined"
      v-bind="$attrs"
      @selection-change="handleSelectionChange"
      @row-click="handleRowClick"
    >
      <slot />
    </el-table>

    <!-- Pagination -->
    <el-pagination
      v-if="showPagination && total > 0"
      class="data-table__pagination"
      :current-page="currentPage"
      :page-size="pageSize"
      :page-sizes="pageSizes"
      :total="total"
      :layout="paginationLayout"
      :background="true"
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
    />
  </el-card>

  <!-- Without card wrapper -->
  <div v-else class="data-table">
    <el-table
      :data="data"
      :loading="loading"
      :stripe="stripe"
      :border="border"
      :height="height"
      :max-height="maxHeight"
      :row-key="rowKey"
      :empty-text="emptyText"
      :highlight-current-row="highlightCurrentRow"
      :row-style="clickableRows ? { cursor: 'pointer' } : undefined"
      v-bind="$attrs"
      @selection-change="handleSelectionChange"
      @row-click="handleRowClick"
    >
      <slot />
    </el-table>

    <!-- Pagination -->
    <el-pagination
      v-if="showPagination && total > 0"
      class="data-table__pagination"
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
import { useBaseTable } from '../BaseTable/useBaseTable'
import type { DataTableProps, DataTableEmits } from './types'

const props = withDefaults(defineProps<DataTableProps>(), {
  showCard: true,
  cardShadow: 'never',
  clickableRows: false,
  highlightCurrentRow: false,
  stripe: true,
  border: false,
  loading: false,
  emptyText: '暂无数据',
  showPagination: false,
  currentPage: 1,
  pageSize: 10,
  pageSizes: () => [10, 20, 50, 100],
  total: 0,
  paginationLayout: 'total, sizes, prev, pager, next, jumper',
})

const emit = defineEmits<DataTableEmits>()

const { handleSelectionChange, handleRowClick, handleCurrentChange, handleSizeChange } =
  useBaseTable(emit)
</script>

<style scoped lang="scss">
@import './styles.scss';
</style>
