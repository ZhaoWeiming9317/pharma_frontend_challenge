/**
 * BaseTable composable - handles table logic
 * Similar to React custom hooks
 */

import type { BaseTableEmits } from './types'

export function useBaseTable(emit: BaseTableEmits) {
  const handleSelectionChange = (selection: any[]) => {
    emit('selection-change', selection)
  }

  const handleRowClick = (row: any, column: any, event: Event) => {
    emit('row-click', row, column, event)
  }

  const handleCurrentChange = (page: number) => {
    emit('page-change', page)
  }

  const handleSizeChange = (size: number) => {
    emit('size-change', size)
  }

  return {
    handleSelectionChange,
    handleRowClick,
    handleCurrentChange,
    handleSizeChange,
  }
}
