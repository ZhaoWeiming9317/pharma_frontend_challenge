/**
 * Drug API service
 * Real API calls using axios - will be intercepted by MSW in mock mode
 */

import client from '../client'
import type { Drug, CreateDrugDto, UpdateDrugDto } from '@/types/drug'

export interface PaginationParams {
  page?: number
  pageSize?: number
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  pageSize: number
}

export const drugApi = {
  /**
   * Get all drugs with pagination
   */
  getDrugs: (params?: PaginationParams) => {
    return client.get<PaginatedResponse<Drug>>('/drugs', { params })
  },

  /**
   * Get drug by ID
   */
  getDrugById: (id: string) => {
    return client.get<Drug>(`/drugs/${id}`)
  },

  /**
   * Create new drug
   */
  createDrug: (data: CreateDrugDto) => {
    return client.post<Drug>('/drugs', data)
  },

  /**
   * Update drug
   */
  updateDrug: (id: string, data: UpdateDrugDto) => {
    return client.put<Drug>(`/drugs/${id}`, data)
  },

  /**
   * Delete drug
   */
  deleteDrug: (id: string) => {
    return client.delete(`/drugs/${id}`)
  },
}
