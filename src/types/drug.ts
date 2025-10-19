/**
 * Drug related types
 */

export interface Drug {
  id: string
  name: string
  manufacturer: string
  batch: string
  expiry: string // ISO date string
  stock: number
  limit: number // per pharmacy limit
}

export interface CreateDrugDto {
  name: string
  manufacturer: string
  batch: string
  expiry: string
  stock: number
  limit: number
}

export interface UpdateDrugDto extends Partial<CreateDrugDto> {
  id: string
}
