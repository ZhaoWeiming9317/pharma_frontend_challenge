/**
 * Reusable pagination composable
 * Handles pagination state and logic for all paginated resources
 */

import { ref, computed, type Ref } from 'vue'
import type { PaginationParams, PaginatedResponse } from '@/types/pagination'
import { DEFAULT_PAGINATION } from '@/types/pagination'

export interface UsePaginationOptions<T> {
  /**
   * Fetch function that accepts pagination params
   */
  fetchFn: (params: PaginationParams) => Promise<PaginatedResponse<T>>

  /**
   * Initial page size
   */
  initialPageSize?: number

  /**
   * Available page sizes
   */
  pageSizes?: number[]
}

export interface UsePaginationReturn<T> {
  // State
  loading: Ref<boolean>
  data: Ref<T[]>
  currentPage: Ref<number>
  pageSize: Ref<number>
  total: Ref<number>
  pageSizes: number[]

  // Computed
  hasData: Ref<boolean>

  // Methods
  fetchData: () => Promise<void>
  handlePageChange: (page: number) => void
  handleSizeChange: (size: number) => void
  refresh: () => Promise<void>
  reset: () => void
}

/**
 * Composable for managing paginated data
 */
export function usePagination<T>(options: UsePaginationOptions<T>): UsePaginationReturn<T> {
  const {
    fetchFn,
    initialPageSize = DEFAULT_PAGINATION.pageSize,
    pageSizes = DEFAULT_PAGINATION.pageSizes,
  } = options

  // State
  const loading = ref(false)
  const data = ref<T[]>([]) as Ref<T[]>
  const currentPage = ref(DEFAULT_PAGINATION.currentPage)
  const pageSize = ref(initialPageSize)
  const total = ref(DEFAULT_PAGINATION.total)

  // Computed
  const hasData = computed(() => data.value.length > 0)

  /**
   * Fetch paginated data
   */
  const fetchData = async () => {
    loading.value = true
    try {
      const response = await fetchFn({
        page: currentPage.value,
        pageSize: pageSize.value,
      })

      data.value = response.data
      total.value = response.total
    } catch (error) {
      console.error('Failed to fetch paginated data:', error)
      throw error
    } finally {
      loading.value = false
    }
  }

  /**
   * Handle page change
   */
  const handlePageChange = (page: number) => {
    currentPage.value = page
    fetchData()
  }

  /**
   * Handle page size change
   */
  const handleSizeChange = (size: number) => {
    pageSize.value = size
    currentPage.value = 1 // Reset to first page
    fetchData()
  }

  /**
   * Refresh current page
   */
  const refresh = async () => {
    await fetchData()
  }

  /**
   * Reset pagination to initial state
   */
  const reset = () => {
    currentPage.value = DEFAULT_PAGINATION.currentPage
    pageSize.value = initialPageSize
    total.value = DEFAULT_PAGINATION.total
    data.value = []
  }

  return {
    // State
    loading,
    data,
    currentPage,
    pageSize,
    total,
    pageSizes,

    // Computed
    hasData,

    // Methods
    fetchData,
    handlePageChange,
    handleSizeChange,
    refresh,
    reset,
  }
}
