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
  http.get('/api/drugs', ({ request }) => {
    const url = new URL(request.url)
    const page = Number(url.searchParams.get('page')) || 1
    const pageSize = Number(url.searchParams.get('pageSize')) || 10

    const start = (page - 1) * pageSize
    const end = start + pageSize
    const paginatedDrugs = mockDrugs.slice(start, end)

    return HttpResponse.json({
      data: paginatedDrugs,
      total: mockDrugs.length,
      page,
      pageSize,
    })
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
)

beforeAll(() => server.listen())
afterEach(() => server.resetHandlers())
afterAll(() => server.close())

describe('Drug API', () => {
  describe('getDrugs', () => {
    it('should fetch paginated list of drugs', async () => {
      const response = await drugApi.getDrugs({ page: 1, pageSize: 10 })
      const result = response.data

      expect(result).toHaveProperty('data')
      expect(result).toHaveProperty('total')
      expect(result).toHaveProperty('page')
      expect(result).toHaveProperty('pageSize')
      expect(result.data).toHaveLength(2)
      expect(result.data[0]).toHaveProperty('id', 'D001')
      expect(result.data[0]).toHaveProperty('name', 'Aspirin')
    })

    it('should return drugs with required fields', async () => {
      const response = await drugApi.getDrugs()
      const result = response.data

      result.data.forEach((drug) => {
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
})
