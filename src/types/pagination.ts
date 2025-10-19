/**
 * Common pagination types
 * Used across all paginated resources
 */

/**
 * Pagination query parameters
 */
export interface PaginationParams {
  page?: number
  pageSize?: number
}

/**
 * Paginated API response
 */
export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  pageSize: number
}

/**
 * Pagination state
 */
export interface PaginationState {
  currentPage: number
  pageSize: number
  total: number
  pageSizes: number[]
}

/**
 * Default pagination configuration
 */
export const DEFAULT_PAGINATION: PaginationState = {
  currentPage: 1,
  pageSize: 10,
  total: 0,
  pageSizes: [10, 20, 50, 100],
}
