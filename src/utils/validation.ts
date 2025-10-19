/**
 * Validation utility functions for drug prescription system
 */

/**
 * Check if a drug is expired
 */
export function isExpired(expiryDate: string): boolean {
  return new Date(expiryDate) < new Date()
}

/**
 * Validate drug name length
 */
export function validateDrugName(name: string): boolean {
  return name.length >= 2 && name.length <= 100
}

/**
 * Validate stock quantity (must be non-negative integer)
 */
export function validateStock(stock: number): boolean {
  return stock >= 0 && Number.isInteger(stock)
}

/**
 * Validate dosage (must be positive integer)
 */
export function validateDosage(dosage: number): boolean {
  return dosage > 0 && Number.isInteger(dosage)
}

/**
 * Validate if dosage exceeds allocation limit
 */
export function exceedsAllocation(dosage: number, limit: number): boolean {
  return dosage > limit
}

/**
 * Validate manufacturer name
 */
export function validateManufacturer(manufacturer: string): boolean {
  return manufacturer.length >= 2 && manufacturer.length <= 100
}

/**
 * Validate batch number
 */
export function validateBatch(batch: string): boolean {
  return batch.length >= 2 && batch.length <= 50
}
