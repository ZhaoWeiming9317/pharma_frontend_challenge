/**
 * Pharmacy related types
 */

export interface AllocatedDrug {
  drugId: string
  drugName: string
  limit: number
}

export interface Pharmacy {
  id: string
  name: string
  allocatedDrugs: AllocatedDrug[]
}

export interface PharmacyListItem {
  id: string
  name: string
}
