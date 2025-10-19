/**
 * DataTable component types
 * Enhanced table with card wrapper and unified styling
 */

export interface DataTableProps {
  // Table data
  data: any[]
  loading?: boolean
  stripe?: boolean
  border?: boolean
  height?: string | number
  maxHeight?: string | number
  rowKey?: string
  emptyText?: string
  
  // Pagination props
  showPagination?: boolean
  currentPage?: number
  pageSize?: number
  pageSizes?: number[]
  total?: number
  paginationLayout?: string
  
  // Card props
  showCard?: boolean
  cardShadow?: 'always' | 'hover' | 'never'
  cardBodyStyle?: any
  
  // Table enhancement
  clickableRows?: boolean
  highlightCurrentRow?: boolean
}

export interface DataTableEmits {
  (e: 'selection-change', selection: any[]): void
  (e: 'row-click', row: any, column: any, event: Event): void
  (e: 'page-change', page: number): void
  (e: 'size-change', size: number): void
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
