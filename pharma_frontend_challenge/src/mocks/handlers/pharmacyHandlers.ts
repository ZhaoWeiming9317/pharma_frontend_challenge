/**
 * MSW handlers for Pharmacy API
 */

import { http, HttpResponse } from 'msw'
import { mockPharmacies } from '../data/pharmacies'

const BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api'

export const pharmacyHandlers = [
  // GET /api/pharmacies - Get all pharmacies (list view)
  http.get(`${BASE_URL}/pharmacies`, () => {
    console.log('🔵 MSW: GET /pharmacies')
    
    // Return simplified list
    const pharmacyList = mockPharmacies.map(({ id, name }) => ({
      id,
      name,
    }))
    
    return HttpResponse.json(pharmacyList)
  }),

  // GET /api/pharmacies/:id - Get pharmacy detail
  http.get(`${BASE_URL}/pharmacies/:id`, ({ params }) => {
    const { id } = params
    console.log('🔵 MSW: GET /pharmacies/:id', id)
    
    const pharmacy = mockPharmacies.find((p) => p.id === id)
    
    if (!pharmacy) {
      return HttpResponse.json(
        { error: 'Pharmacy not found' },
        { status: 404 }
      )
    }
    
    return HttpResponse.json(pharmacy)
  }),
]
