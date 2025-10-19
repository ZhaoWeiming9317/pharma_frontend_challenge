/**
 * MSW handlers for Pharmacy API
 */

import { http, HttpResponse } from 'msw'
import { mockPharmacies } from '../data/pharmacies'

const BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api'

export const pharmacyHandlers = [
  // GET /api/pharmacies - Get all pharmacies with pagination
  http.get(`${BASE_URL}/pharmacies`, ({ request }) => {
    const url = new URL(request.url)
    const page = Number(url.searchParams.get('page')) || 1
    const pageSize = Number(url.searchParams.get('pageSize')) || 10

    console.log(`🔵 MSW: GET /pharmacies (page: ${page}, pageSize: ${pageSize})`)

    const start = (page - 1) * pageSize
    const end = start + pageSize
    const paginatedPharmacies = mockPharmacies.slice(start, end)

    return HttpResponse.json({
      data: paginatedPharmacies.map(({ id, name }) => ({
        id,
        name,
      })),
      total: mockPharmacies.length,
      page,
      pageSize,
    })
  }),

  // GET /api/pharmacies/:id - Get pharmacy detail
  http.get(`${BASE_URL}/pharmacies/:id`, ({ params }) => {
    const { id } = params
    console.log('🔵 MSW: GET /pharmacies/:id', id)

    const pharmacy = mockPharmacies.find((p) => p.id === id)

    if (!pharmacy) {
      return HttpResponse.json({ error: 'Pharmacy not found' }, { status: 404 })
    }

    return HttpResponse.json(pharmacy)
  }),
]
