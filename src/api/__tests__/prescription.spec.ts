import { describe, it, expect, beforeAll, afterEach, afterAll } from 'vitest'
import { http, HttpResponse } from 'msw'
import { setupServer } from 'msw/node'
import { prescriptionApi } from '../services/prescriptionApi'
import type { Prescription, PrescriptionDetail } from '@/types/prescription'

// Mock data
const mockPrescriptions: Prescription[] = [
  {
    id: 'RX001',
    patientId: 'P001',
    patientName: 'John Doe',
    pharmacyId: 'PH001',
    pharmacyName: 'Main Pharmacy',
    status: 'PENDING',
    createdAt: '2025-10-19T10:00:00Z',
  },
  {
    id: 'RX002',
    patientId: 'P002',
    patientName: 'Jane Smith',
    pharmacyId: 'PH002',
    pharmacyName: 'City Pharmacy',
    status: 'FULFILLED',
    createdAt: '2025-10-18T14:30:00Z',
  },
]

const mockPrescriptionDetail: PrescriptionDetail = {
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
      isExpired: false,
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

const server = setupServer(
  http.get('/api/prescriptions', () => {
    return HttpResponse.json(mockPrescriptions)
  }),
  http.get('/api/prescriptions/:id', ({ params }) => {
    const { id } = params
    if (id === 'RX001') {
      return HttpResponse.json(mockPrescriptionDetail)
    }
    return HttpResponse.json({ error: 'Prescription not found' }, { status: 404 })
  }),
  http.post('/api/prescriptions/:id/fulfill', ({ params }) => {
    const { id } = params
    if (id === 'RX001') {
      return HttpResponse.json({ success: true })
    }
    if (id === 'RX999') {
      return HttpResponse.json(
        {
          success: false,
          errors: ['Drug D001 is expired', 'Drug D002 exceeds pharmacy allocation'],
        },
        { status: 400 }
      )
    }
    return HttpResponse.json({ error: 'Prescription not found' }, { status: 404 })
  }),
)

beforeAll(() => server.listen())
afterEach(() => server.resetHandlers())
afterAll(() => server.close())

describe('Prescription API', () => {
  describe('getPrescriptions', () => {
    it('should fetch list of prescriptions', async () => {
      const response = await prescriptionApi.getPrescriptions()
      const prescriptions = response.data

      expect(prescriptions).toHaveLength(2)
      expect(prescriptions[0]).toHaveProperty('id', 'RX001')
      expect(prescriptions[0]).toHaveProperty('status', 'PENDING')
      expect(prescriptions[1]).toHaveProperty('status', 'FULFILLED')
    })

    it('should return prescriptions with required fields', async () => {
      const response = await prescriptionApi.getPrescriptions()
      const prescriptions = response.data

      prescriptions.forEach((prescription) => {
        expect(prescription).toHaveProperty('id')
        expect(prescription).toHaveProperty('patientId')
        expect(prescription).toHaveProperty('pharmacyId')
        expect(prescription).toHaveProperty('status')
        expect(prescription).toHaveProperty('createdAt')
      })
    })
  })

  describe('getPrescriptionById', () => {
    it('should fetch prescription detail with drug information', async () => {
      const response = await prescriptionApi.getPrescriptionById('RX001')
      const detail = response.data

      expect(detail.id).toBe('RX001')
      expect(detail.drugs).toHaveLength(2)
      expect(detail.drugsDetail).toHaveLength(2)
      expect(detail.drugsDetail![0]).toHaveProperty('drugName')
      expect(detail.drugsDetail![0]).toHaveProperty('isExpired')
      expect(detail.drugsDetail![0]).toHaveProperty('exceedsAllocation')
    })

    it('should return 404 for non-existent prescription', async () => {
      try {
        await prescriptionApi.getPrescriptionById('INVALID_ID')
        expect.fail('Should have thrown an error')
      } catch (error: any) {
        expect(error.response?.status).toBe(404)
      }
    })
  })

  describe('fulfillPrescription', () => {
    it('should successfully fulfill a valid prescription', async () => {
      const response = await prescriptionApi.fulfillPrescription('RX001')
      const result = response.data

      expect(result.success).toBe(true)
      expect(result.errors).toBeUndefined()
    })

    it('should return errors for invalid prescription', async () => {
      try {
        await prescriptionApi.fulfillPrescription('RX999')
        expect.fail('Should have thrown an error')
      } catch (error: any) {
        expect(error.response?.status).toBe(400)
        expect(error.response?.data.success).toBe(false)
        expect(error.response?.data.errors).toHaveLength(2)
        expect(error.response?.data.errors[0]).toContain('expired')
        expect(error.response?.data.errors[1]).toContain('exceeds')
      }
    })

    it('should return 404 for non-existent prescription', async () => {
      try {
        await prescriptionApi.fulfillPrescription('INVALID_ID')
        expect.fail('Should have thrown an error')
      } catch (error: any) {
        expect(error.response?.status).toBe(404)
      }
    })
  })
})
