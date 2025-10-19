/**
 * DataTable composable - handles table logic
 */

import type { DataTableEmits } from './types'

export function useDataTable(emit: DataTableEmits) {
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
