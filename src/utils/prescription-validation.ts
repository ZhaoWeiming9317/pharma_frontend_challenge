/**
 * Prescription business logic validation utilities
 */

/**
 * Check if dosage exceeds allocation limit
 */
export function checkDosageLimit(dosage: number, limit: number): boolean {
  return dosage <= limit
}

/**
 * Validate prescription status
 */
export function isValidStatus(status: string): boolean {
  const validStatuses = ['PENDING', 'FULFILLED', 'FAILED']
  return validStatuses.includes(status)
}

/**
 * Check if prescription can be fulfilled
 */
export function canFulfill(status: string): boolean {
  return status === 'PENDING'
}

/**
 * Calculate total dosage for multiple drugs
 */
export function calculateTotalDosage(drugs: Array<{ dosage: number }>): number {
  return drugs.reduce((total, drug) => total + drug.dosage, 0)
}

/**
 * Check if any drug in prescription has validation issues
 */
export function hasValidationErrors(
  drugs: Array<{ isExpired?: boolean; exceedsAllocation?: boolean }>
): boolean {
  return drugs.some((drug) => drug.isExpired || drug.exceedsAllocation)
}
