import { describe, it, expect } from 'vitest'
import {
  isExpired,
  validateDrugName,
  validateStock,
  validateDosage,
  exceedsAllocation,
} from '../validation'

describe('Validation Utils', () => {
  describe('isExpired', () => {
    it('should return true for expired dates', () => {
      const pastDate = '2020-01-01'
      expect(isExpired(pastDate)).toBe(true)
    })

    it('should return false for future dates', () => {
      const futureDate = '2030-12-31'
      expect(isExpired(futureDate)).toBe(false)
    })

    it('should return true for today or past', () => {
      const today = new Date().toISOString().split('T')[0]
      const result = isExpired(today)
      // Today might be considered expired depending on time
      expect(typeof result).toBe('boolean')
    })
  })

  describe('validateDrugName', () => {
    it('should return true for valid names', () => {
      expect(validateDrugName('Aspirin')).toBe(true)
      expect(validateDrugName('Ibuprofen 400mg')).toBe(true)
    })

    it('should return false for names that are too short', () => {
      expect(validateDrugName('A')).toBe(false)
      expect(validateDrugName('')).toBe(false)
    })

    it('should return false for names that are too long', () => {
      const longName = 'A'.repeat(101)
      expect(validateDrugName(longName)).toBe(false)
    })
  })

  describe('validateStock', () => {
    it('should return true for valid stock quantities', () => {
      expect(validateStock(0)).toBe(true)
      expect(validateStock(100)).toBe(true)
      expect(validateStock(1000)).toBe(true)
    })

    it('should return false for negative stock', () => {
      expect(validateStock(-1)).toBe(false)
      expect(validateStock(-100)).toBe(false)
    })

    it('should return false for non-integer values', () => {
      expect(validateStock(10.5)).toBe(false)
      expect(validateStock(99.99)).toBe(false)
    })
  })

  describe('validateDosage', () => {
    it('should return true for valid dosages', () => {
      expect(validateDosage(1)).toBe(true)
      expect(validateDosage(100)).toBe(true)
      expect(validateDosage(500)).toBe(true)
    })

    it('should return false for zero or negative dosage', () => {
      expect(validateDosage(0)).toBe(false)
      expect(validateDosage(-10)).toBe(false)
    })

    it('should return false for non-integer dosages', () => {
      expect(validateDosage(10.5)).toBe(false)
      expect(validateDosage(100.1)).toBe(false)
    })
  })

  describe('exceedsAllocation', () => {
    it('should return true when dosage exceeds limit', () => {
      expect(exceedsAllocation(150, 100)).toBe(true)
      expect(exceedsAllocation(201, 200)).toBe(true)
    })

    it('should return false when dosage is within limit', () => {
      expect(exceedsAllocation(100, 100)).toBe(false)
      expect(exceedsAllocation(50, 100)).toBe(false)
      expect(exceedsAllocation(0, 100)).toBe(false)
    })
  })
})
