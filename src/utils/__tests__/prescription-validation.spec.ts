import { describe, it, expect } from 'vitest'
import {
  checkDosageLimit,
  isValidStatus,
  canFulfill,
  calculateTotalDosage,
  hasValidationErrors,
} from '../prescription-validation'

describe('Prescription Validation Logic', () => {
  describe('checkDosageLimit', () => {
    it('should return true when dosage is within limit', () => {
      expect(checkDosageLimit(100, 200)).toBe(true)
      expect(checkDosageLimit(200, 200)).toBe(true)
      expect(checkDosageLimit(0, 100)).toBe(true)
    })

    it('should return false when dosage exceeds limit', () => {
      expect(checkDosageLimit(300, 200)).toBe(false)
      expect(checkDosageLimit(201, 200)).toBe(false)
    })
  })

  describe('isValidStatus', () => {
    it('should return true for valid statuses', () => {
      expect(isValidStatus('PENDING')).toBe(true)
      expect(isValidStatus('FULFILLED')).toBe(true)
      expect(isValidStatus('FAILED')).toBe(true)
    })

    it('should return false for invalid statuses', () => {
      expect(isValidStatus('INVALID')).toBe(false)
      expect(isValidStatus('pending')).toBe(false)
      expect(isValidStatus('')).toBe(false)
    })
  })

  describe('canFulfill', () => {
    it('should return true only for PENDING status', () => {
      expect(canFulfill('PENDING')).toBe(true)
    })

    it('should return false for other statuses', () => {
      expect(canFulfill('FULFILLED')).toBe(false)
      expect(canFulfill('FAILED')).toBe(false)
      expect(canFulfill('INVALID')).toBe(false)
    })
  })

  describe('calculateTotalDosage', () => {
    it('should correctly sum up dosages', () => {
      const drugs = [
        { dosage: 100 },
        { dosage: 200 },
        { dosage: 50 },
      ]
      expect(calculateTotalDosage(drugs)).toBe(350)
    })

    it('should return 0 for empty array', () => {
      expect(calculateTotalDosage([])).toBe(0)
    })

    it('should handle single drug', () => {
      expect(calculateTotalDosage([{ dosage: 250 }])).toBe(250)
    })
  })

  describe('hasValidationErrors', () => {
    it('should return false when no errors', () => {
      const drugs = [
        { isExpired: false, exceedsAllocation: false },
        { isExpired: false, exceedsAllocation: false },
      ]
      expect(hasValidationErrors(drugs)).toBe(false)
    })

    it('should return true when drug is expired', () => {
      const drugs = [
        { isExpired: true, exceedsAllocation: false },
        { isExpired: false, exceedsAllocation: false },
      ]
      expect(hasValidationErrors(drugs)).toBe(true)
    })

    it('should return true when drug exceeds allocation', () => {
      const drugs = [
        { isExpired: false, exceedsAllocation: true },
        { isExpired: false, exceedsAllocation: false },
      ]
      expect(hasValidationErrors(drugs)).toBe(true)
    })

    it('should return true when multiple errors', () => {
      const drugs = [
        { isExpired: true, exceedsAllocation: false },
        { isExpired: false, exceedsAllocation: true },
      ]
      expect(hasValidationErrors(drugs)).toBe(true)
    })

    it('should handle drugs without error flags', () => {
      const drugs = [{}]
      expect(hasValidationErrors(drugs)).toBe(false)
    })
  })
})
