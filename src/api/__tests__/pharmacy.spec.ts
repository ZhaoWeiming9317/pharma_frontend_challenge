import { describe, it, expect, beforeAll, afterEach, afterAll } from 'vitest'
import { http, HttpResponse } from 'msw'
import { setupServer } from 'msw/node'
import { pharmacyApi } from '../services/pharmacyApi'
import type { PharmacyListItem, Pharmacy } from '@/types/pharmacy'

// Mock data
const mockPharmacies: PharmacyListItem[] = [
  { id: 'PH001', name: 'Main Pharmacy' },
  { id: 'PH002', name: 'City Pharmacy' },
  { id: 'PH003', name: 'Downtown Pharmacy' },
]

const mockPharmacyDetail: Pharmacy = {
  id: 'PH001',
  name: 'Main Pharmacy',
  allocatedDrugs: [
    { drugId: 'D001', drugName: 'Aspirin', limit: 200 },
    { drugId: 'D002', drugName: 'Ibuprofen', limit: 150 },
    { drugId: 'D003', drugName: 'Paracetamol', limit: 300 },
  ],
}

const server = setupServer(
  http.get('/api/pharmacies', () => {
    return HttpResponse.json(mockPharmacies)
  }),
  http.get('/api/pharmacies/:id', ({ params }) => {
    const { id } = params
    if (id === 'PH001') {
      return HttpResponse.json(mockPharmacyDetail)
    }
    return HttpResponse.json({ error: 'Pharmacy not found' }, { status: 404 })
  }),
)

beforeAll(() => server.listen())
afterEach(() => server.resetHandlers())
afterAll(() => server.close())

describe('Pharmacy API', () => {
  describe('getPharmacies', () => {
    it('should fetch list of pharmacies', async () => {
      const response = await pharmacyApi.getPharmacies()
      const pharmacies = response.data

      expect(pharmacies).toHaveLength(3)
      expect(pharmacies[0]).toHaveProperty('id', 'PH001')
      expect(pharmacies[0]).toHaveProperty('name', 'Main Pharmacy')
    })

    it('should return pharmacies with required fields', async () => {
      const response = await pharmacyApi.getPharmacies()
      const pharmacies = response.data

      pharmacies.forEach((pharmacy) => {
        expect(pharmacy).toHaveProperty('id')
        expect(pharmacy).toHaveProperty('name')
        expect(pharmacy.id).toMatch(/^PH\d+$/)
      })
    })
  })

  describe('getPharmacyById', () => {
    it('should fetch pharmacy detail with allocated drugs', async () => {
      const response = await pharmacyApi.getPharmacyById('PH001')
      const pharmacy = response.data

      expect(pharmacy.id).toBe('PH001')
      expect(pharmacy.name).toBe('Main Pharmacy')
      expect(pharmacy.allocatedDrugs).toHaveLength(3)
    })

    it('should return allocated drugs with proper structure', async () => {
      const response = await pharmacyApi.getPharmacyById('PH001')
      const pharmacy = response.data

      pharmacy.allocatedDrugs.forEach((drug) => {
        expect(drug).toHaveProperty('drugId')
        expect(drug).toHaveProperty('drugName')
        expect(drug).toHaveProperty('limit')
        expect(typeof drug.limit).toBe('number')
        expect(drug.limit).toBeGreaterThan(0)
      })
    })

    it('should return 404 for non-existent pharmacy', async () => {
      try {
        await pharmacyApi.getPharmacyById('INVALID_ID')
        expect.fail('Should have thrown an error')
      } catch (error: any) {
        expect(error.response?.status).toBe(404)
      }
    })
  })
})
