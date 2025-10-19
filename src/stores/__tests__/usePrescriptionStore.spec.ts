import { describe, it, expect, beforeEach, vi } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { usePrescriptionStore } from '../usePrescriptionStore'
import { useDrugStore } from '../useDrugStore'
import { usePharmacyStore } from '../usePharmacyStore'
import type { PrescriptionDetail } from '@/types/prescription'

// Mock the API
vi.mock('@/api', () => ({
  prescriptionApi: {
    fulfillPrescription: vi.fn(),
  },
}))

// Mock ElMessageBox
vi.mock('element-plus', () => ({
  ElMessage: {
    success: vi.fn(),
    error: vi.fn(),
  },
  ElMessageBox: {
    confirm: vi.fn().mockResolvedValue(true),
  },
}))

describe('usePrescriptionStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  describe('validatePrescription', () => {
    it('should validate a prescription with no issues', async () => {
      const prescriptionStore = usePrescriptionStore()
      const drugStore = useDrugStore()
      const pharmacyStore = usePharmacyStore()

      // Mock drug store methods
      vi.spyOn(drugStore, 'getDrugById').mockResolvedValue({
        id: 'D001',
        name: 'Aspirin',
        manufacturer: 'ACME',
        batch: 'B001',
        expiry: '2026-12-31',
        stock: 200,
        limit: 300,
      })
      vi.spyOn(drugStore, 'isDrugExpired').mockReturnValue(false)
      vi.spyOn(drugStore, 'checkStock').mockReturnValue(true)
      vi.spyOn(pharmacyStore, 'checkAllocationLimit').mockResolvedValue(true)

      const prescription: PrescriptionDetail = {
        id: 'RX001',
        patientId: 'P001',
        patientName: 'John Doe',
        pharmacyId: 'PH001',
        pharmacyName: 'Main Pharmacy',
        status: 'PENDING',
        createdAt: '2025-10-19T10:00:00Z',
        drugs: [{ drugId: 'D001', dosage: 100 }],
        drugsDetail: [
          {
            drugId: 'D001',
            drugName: 'Aspirin',
            dosage: 100,
            isExpired: false,
            exceedsAllocation: false,
          },
        ],
      }

      const result = await prescriptionStore.validatePrescription(prescription)

      expect(result.valid).toBe(true)
      expect(result.errors).toHaveLength(0)
    })

    it('should detect expired drugs', async () => {
      const prescriptionStore = usePrescriptionStore()
      const drugStore = useDrugStore()
      const pharmacyStore = usePharmacyStore()

      vi.spyOn(drugStore, 'getDrugById').mockResolvedValue({
        id: 'D001',
        name: 'Aspirin',
        manufacturer: 'ACME',
        batch: 'B001',
        expiry: '2020-12-31',
        stock: 200,
        limit: 300,
      })
      vi.spyOn(drugStore, 'isDrugExpired').mockReturnValue(true)
      vi.spyOn(drugStore, 'checkStock').mockReturnValue(true)
      vi.spyOn(pharmacyStore, 'checkAllocationLimit').mockResolvedValue(true)

      const prescription: PrescriptionDetail = {
        id: 'RX001',
        patientId: 'P001',
        patientName: 'John Doe',
        pharmacyId: 'PH001',
        pharmacyName: 'Main Pharmacy',
        status: 'PENDING',
        createdAt: '2025-10-19T10:00:00Z',
        drugs: [{ drugId: 'D001', dosage: 100 }],
        drugsDetail: [
          {
            drugId: 'D001',
            drugName: 'Aspirin',
            dosage: 100,
            isExpired: true,
            exceedsAllocation: false,
          },
        ],
      }

      const result = await prescriptionStore.validatePrescription(prescription)

      expect(result.valid).toBe(false)
      expect(result.errors).toHaveLength(1)
      expect(result.errors[0]).toContain('已过期')
    })

    it('should detect drugs exceeding allocation limits', async () => {
      const prescriptionStore = usePrescriptionStore()
      const drugStore = useDrugStore()
      const pharmacyStore = usePharmacyStore()

      vi.spyOn(drugStore, 'getDrugById').mockResolvedValue({
        id: 'D001',
        name: 'Aspirin',
        manufacturer: 'ACME',
        batch: 'B001',
        expiry: '2026-12-31',
        stock: 200,
        limit: 300,
      })
      vi.spyOn(drugStore, 'isDrugExpired').mockReturnValue(false)
      vi.spyOn(drugStore, 'checkStock').mockReturnValue(true)
      vi.spyOn(pharmacyStore, 'checkAllocationLimit').mockResolvedValue(false)

      const prescription: PrescriptionDetail = {
        id: 'RX001',
        patientId: 'P001',
        patientName: 'John Doe',
        pharmacyId: 'PH001',
        pharmacyName: 'Main Pharmacy',
        status: 'PENDING',
        createdAt: '2025-10-19T10:00:00Z',
        drugs: [{ drugId: 'D001', dosage: 500 }],
        drugsDetail: [
          {
            drugId: 'D001',
            drugName: 'Aspirin',
            dosage: 500,
            isExpired: false,
            exceedsAllocation: true,
          },
        ],
      }

      const result = await prescriptionStore.validatePrescription(prescription)

      expect(result.valid).toBe(false)
      expect(result.errors).toHaveLength(1)
      expect(result.errors[0]).toContain('超出药房限额')
    })

    it('should detect insufficient stock', async () => {
      const prescriptionStore = usePrescriptionStore()
      const drugStore = useDrugStore()
      const pharmacyStore = usePharmacyStore()

      vi.spyOn(drugStore, 'getDrugById').mockResolvedValue({
        id: 'D001',
        name: 'Aspirin',
        manufacturer: 'ACME',
        batch: 'B001',
        expiry: '2026-12-31',
        stock: 50,
        limit: 300,
      })
      vi.spyOn(drugStore, 'isDrugExpired').mockReturnValue(false)
      vi.spyOn(drugStore, 'checkStock').mockReturnValue(false)
      vi.spyOn(pharmacyStore, 'checkAllocationLimit').mockResolvedValue(true)

      const prescription: PrescriptionDetail = {
        id: 'RX001',
        patientId: 'P001',
        patientName: 'John Doe',
        pharmacyId: 'PH001',
        pharmacyName: 'Main Pharmacy',
        status: 'PENDING',
        createdAt: '2025-10-19T10:00:00Z',
        drugs: [{ drugId: 'D001', dosage: 100 }],
        drugsDetail: [
          {
            drugId: 'D001',
            drugName: 'Aspirin',
            dosage: 100,
            isExpired: false,
            exceedsAllocation: false,
          },
        ],
      }

      const result = await prescriptionStore.validatePrescription(prescription)

      expect(result.valid).toBe(false)
      expect(result.errors).toHaveLength(1)
      expect(result.errors[0]).toContain('库存不足')
    })

    it('should detect multiple validation errors', async () => {
      const prescriptionStore = usePrescriptionStore()
      const drugStore = useDrugStore()
      const pharmacyStore = usePharmacyStore()

      // First drug: expired
      vi.spyOn(drugStore, 'getDrugById')
        .mockResolvedValueOnce({
          id: 'D001',
          name: 'Aspirin',
          manufacturer: 'ACME',
          batch: 'B001',
          expiry: '2020-12-31',
          stock: 200,
          limit: 300,
        })
        .mockResolvedValueOnce({
          id: 'D002',
          name: 'Ibuprofen',
          manufacturer: 'BioMed',
          batch: 'B002',
          expiry: '2026-12-31',
          stock: 50,
          limit: 200,
        })

      vi.spyOn(drugStore, 'isDrugExpired')
        .mockReturnValueOnce(true)
        .mockReturnValueOnce(false)

      vi.spyOn(drugStore, 'checkStock')
        .mockReturnValueOnce(true)
        .mockReturnValueOnce(false)

      vi.spyOn(pharmacyStore, 'checkAllocationLimit')
        .mockResolvedValue(true)

      const prescription: PrescriptionDetail = {
        id: 'RX001',
        patientId: 'P001',
        patientName: 'John Doe',
        pharmacyId: 'PH001',
        pharmacyName: 'Main Pharmacy',
        status: 'PENDING',
        createdAt: '2025-10-19T10:00:00Z',
        drugs: [
          { drugId: 'D001', dosage: 100 },
          { drugId: 'D002', dosage: 200 },
        ],
        drugsDetail: [
          {
            drugId: 'D001',
            drugName: 'Aspirin',
            dosage: 100,
            isExpired: true,
            exceedsAllocation: false,
          },
          {
            drugId: 'D002',
            drugName: 'Ibuprofen',
            dosage: 200,
            isExpired: false,
            exceedsAllocation: false,
          },
        ],
      }

      const result = await prescriptionStore.validatePrescription(prescription)

      expect(result.valid).toBe(false)
      expect(result.errors.length).toBeGreaterThanOrEqual(2)
    })
  })
})
