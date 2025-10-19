/**
 * MSW handlers for Drug API
 */

import { http, HttpResponse } from 'msw'
import { mockDrugs } from '../data/drugs'
import type { CreateDrugDto } from '@/types/drug'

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

    // Generate new ID with timestamp to ensure uniqueness
    const newId = `D${Date.now()}`

    const newDrug = {
      id: newId,
      ...body,
    }

    mockDrugs.push(newDrug)

    return HttpResponse.json(newDrug, { status: 201 })
  }),
]
