/**
 * BaseTable component types
 */

export interface BaseTableProps {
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
}

export interface BaseTableEmits {
  (e: 'selection-change', selection: any[]): void
  (e: 'row-click', row: any, column: any, event: Event): void
  (e: 'page-change', page: number): void
  (e: 'size-change', size: number): void
}

export const baseTableDefaultProps: Partial<BaseTableProps> = {
  data: [],
  loading: false,
  stripe: true,
  border: true,
  emptyText: '暂无数据',
  showPagination: false,
  currentPage: 1,
  pageSize: 10,
  pageSizes: [10, 20, 50, 100],
  total: 0,
  paginationLayout: 'total, sizes, prev, pager, next, jumper',
}
