/**
 * MSW handlers for Drug API
 */

import { http, HttpResponse } from 'msw'
import { mockDrugs } from '../data/drugs'
import type { CreateDrugDto, Drug } from '@/types/drug'

const BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api'

export const drugHandlers = [
  // GET /api/drugs - Get all drugs with pagination
  http.get(`${BASE_URL}/drugs`, ({ request }) => {
    const url = new URL(request.url)
    const page = Number(url.searchParams.get('page')) || 1
    const pageSize = Number(url.searchParams.get('pageSize')) || 10

    console.log(`🔵 MSW: GET /drugs (page: ${page}, pageSize: ${pageSize})`)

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

  // GET /api/drugs/:id - Get drug by ID
  http.get(`${BASE_URL}/drugs/:id`, ({ params }) => {
    const { id } = params
    console.log('🔵 MSW: GET /drugs/:id', id)

    const drug = mockDrugs.find((d) => d.id === id)

    if (!drug) {
      return HttpResponse.json({ error: 'Drug not found' }, { status: 404 })
    }

    return HttpResponse.json(drug)
  }),

  // POST /api/drugs - Create new drug
  http.post(`${BASE_URL}/drugs`, async ({ request }) => {
    console.log('🔵 MSW: POST /drugs')

    const body = (await request.json()) as CreateDrugDto

    // Generate new ID
    const newId = `D${String(mockDrugs.length + 1).padStart(3, '0')}`

    const newDrug = {
      id: newId,
      ...body,
    }

    mockDrugs.push(newDrug)

    return HttpResponse.json(newDrug, { status: 201 })
  }),

  // PUT /api/drugs/:id - Update drug
  http.put(`${BASE_URL}/drugs/:id`, async ({ params, request }) => {
    const { id } = params
    console.log('🔵 MSW: PUT /drugs/:id', id)

    const body = (await request.json()) as Partial<CreateDrugDto>
    const index = mockDrugs.findIndex((d) => d.id === id)

    if (index === -1) {
      return HttpResponse.json({ error: 'Drug not found' }, { status: 404 })
    }

    const currentDrug = mockDrugs[index]!
    mockDrugs[index] = {
      ...currentDrug,
      ...body,
      id: currentDrug.id, // Preserve the id
    } as Drug

    return HttpResponse.json(mockDrugs[index])
  }),

  // DELETE /api/drugs/:id - Delete drug
  http.delete(`${BASE_URL}/drugs/:id`, ({ params }) => {
    const { id } = params
    console.log('🔵 MSW: DELETE /drugs/:id', id)

    const index = mockDrugs.findIndex((d) => d.id === id)

    if (index === -1) {
      return HttpResponse.json({ error: 'Drug not found' }, { status: 404 })
    }

    mockDrugs.splice(index, 1)

    return HttpResponse.json({ success: true }, { status: 204 })
  }),
]
