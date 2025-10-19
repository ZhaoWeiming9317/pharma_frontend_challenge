/**
 * DataTable component types
 * Enhanced table with card wrapper and unified styling
 */

import type { BaseTableProps, BaseTableEmits } from '../BaseTable/types'

export interface DataTableProps extends BaseTableProps {
  // Card props
  showCard?: boolean
  cardShadow?: 'always' | 'hover' | 'never'
  cardBodyStyle?: any
  
  // Table enhancement
  clickableRows?: boolean
  highlightCurrentRow?: boolean
}

export interface DataTableEmits extends BaseTableEmits {
  // Inherits all BaseTable emits
}

export const dataTableDefaultProps: Partial<DataTableProps> = {
  showCard: true,
  cardShadow: 'never',
  clickableRows: false,
  highlightCurrentRow: false,
  stripe: true,
  border: false,
  emptyText: '暂无数据',
  showPagination: false,
  currentPage: 1,
  pageSize: 10,
  pageSizes: [10, 20, 50, 100],
  total: 0,
  paginationLayout: 'total, sizes, prev, pager, next, jumper',
}
