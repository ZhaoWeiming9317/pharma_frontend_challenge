import { describe, it, expect, beforeAll, afterEach, afterAll } from 'vitest'
import { http, HttpResponse } from 'msw'
import { setupServer } from 'msw/node'
import { drugApi } from '../services/drugApi'
import type { Drug, CreateDrugDto } from '@/types/drug'

// Mock server setup
const mockDrugs: Drug[] = [
  {
    id: 'D001',
    name: 'Aspirin',
    manufacturer: 'ACME Pharma',
    batch: 'B202403',
    expiry: '2026-01-01',
    stock: 150,
    limit: 200,
  },
  {
    id: 'D002',
    name: 'Ibuprofen',
    manufacturer: 'BioMed Inc',
    batch: 'B202404',
    expiry: '2025-12-31',
    stock: 100,
    limit: 150,
  },
]

const server = setupServer(
  http.get('/api/drugs', () => {
    return HttpResponse.json(mockDrugs)
  }),
  http.post('/api/drugs', async ({ request }) => {
    const body = (await request.json()) as CreateDrugDto
    const newDrug: Drug = {
      id: `D${Date.now()}`,
      ...body,
    }
    mockDrugs.push(newDrug)
    return HttpResponse.json(newDrug, { status: 201 })
  }),
  http.put('/api/drugs/:id', async ({ params, request }) => {
    const { id } = params
    const body = (await request.json()) as Partial<Drug>
    const index = mockDrugs.findIndex((d) => d.id === id)
    
    if (index === -1) {
      return HttpResponse.json({ error: 'Drug not found' }, { status: 404 })
    }
    
    mockDrugs[index] = { ...mockDrugs[index]!, ...body, id: mockDrugs[index]!.id }
    return HttpResponse.json(mockDrugs[index])
  }),
  http.delete('/api/drugs/:id', ({ params }) => {
    const { id } = params
    const index = mockDrugs.findIndex((d) => d.id === id)
    
    if (index === -1) {
      return HttpResponse.json({ error: 'Drug not found' }, { status: 404 })
    }
    
    mockDrugs.splice(index, 1)
    return HttpResponse.json({}, { status: 204 })
  }),
)

beforeAll(() => server.listen())
afterEach(() => server.resetHandlers())
afterAll(() => server.close())

describe('Drug API', () => {
  describe('getDrugs', () => {
    it('should fetch list of drugs', async () => {
      const response = await drugApi.getDrugs()
      const drugs = response.data
      
      expect(drugs).toHaveLength(2)
      expect(drugs[0]).toHaveProperty('id', 'D001')
      expect(drugs[0]).toHaveProperty('name', 'Aspirin')
      expect(drugs[1]).toHaveProperty('id', 'D002')
      expect(drugs[1]).toHaveProperty('name', 'Ibuprofen')
    })

    it('should return array of drugs with required fields', async () => {
      const response = await drugApi.getDrugs()
      const drugs = response.data
      
      drugs.forEach((drug) => {
        expect(drug).toHaveProperty('id')
        expect(drug).toHaveProperty('name')
        expect(drug).toHaveProperty('manufacturer')
        expect(drug).toHaveProperty('batch')
        expect(drug).toHaveProperty('expiry')
        expect(drug).toHaveProperty('stock')
        expect(drug).toHaveProperty('limit')
      })
    })
  })

  describe('createDrug', () => {
    it('should create a new drug', async () => {
      const newDrugData: CreateDrugDto = {
        name: 'Paracetamol',
        manufacturer: 'PharmaCo',
        batch: 'B202405',
        expiry: '2027-06-30',
        stock: 200,
        limit: 250,
      }

      const response = await drugApi.createDrug(newDrugData)
      const createdDrug = response.data

      expect(createdDrug).toHaveProperty('id')
      expect(createdDrug.name).toBe('Paracetamol')
      expect(createdDrug.manufacturer).toBe('PharmaCo')
      expect(createdDrug.stock).toBe(200)
    })

    it('should return drug with generated ID', async () => {
      const newDrugData: CreateDrugDto = {
        name: 'Test Drug',
        manufacturer: 'Test Pharma',
        batch: 'TEST001',
        expiry: '2028-01-01',
        stock: 50,
        limit: 100,
      }

      const response = await drugApi.createDrug(newDrugData)
      const createdDrug = response.data

      expect(createdDrug.id).toMatch(/^D\d+$/)
    })
  })

  describe('updateDrug', () => {
    it('should update an existing drug', async () => {
      const updateData = {
        name: 'Updated Aspirin',
        stock: 200,
      }

      const response = await drugApi.updateDrug('D001', updateData)
      const updatedDrug = response.data

      expect(updatedDrug.id).toBe('D001')
      expect(updatedDrug.name).toBe('Updated Aspirin')
      expect(updatedDrug.stock).toBe(200)
    })

    it('should return 404 for non-existent drug', async () => {
      try {
        await drugApi.updateDrug('INVALID_ID', { stock: 100 })
        expect.fail('Should have thrown an error')
      } catch (error: any) {
        expect(error.response?.status).toBe(404)
      }
    })
  })

  describe('deleteDrug', () => {
    it('should delete an existing drug', async () => {
      const response = await drugApi.deleteDrug('D001')
      expect(response.status).toBe(204)
    })

    it('should return 404 when deleting non-existent drug', async () => {
      try {
        await drugApi.deleteDrug('INVALID_ID')
        expect.fail('Should have thrown an error')
      } catch (error: any) {
        expect(error.response?.status).toBe(404)
      }
    })
  })
})
