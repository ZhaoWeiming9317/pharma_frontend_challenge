/**
 * MSW handlers for Prescription API
 */

import { http, HttpResponse } from 'msw'
import { mockPrescriptions } from '../data/prescriptions'
import { mockDrugs, isDrugExpired } from '../data/drugs'
import { mockPharmacies } from '../data/pharmacies'
import type { PrescriptionDetail, FulfillmentResponse } from '@/types/prescription'

const BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api'

export const prescriptionHandlers = [
  // GET /api/prescriptions - Get all prescriptions with pagination
  http.get(`${BASE_URL}/prescriptions`, ({ request }) => {
    const url = new URL(request.url)
    const page = Number(url.searchParams.get('page')) || 1
    const pageSize = Number(url.searchParams.get('pageSize')) || 10

    console.log(`🔵 MSW: GET /prescriptions (page: ${page}, pageSize: ${pageSize})`)

    const start = (page - 1) * pageSize
    const end = start + pageSize
    const paginatedPrescriptions = mockPrescriptions.slice(start, end)

    return HttpResponse.json({
      data: paginatedPrescriptions,
      total: mockPrescriptions.length,
      page,
      pageSize,
    })
  }),

  // GET /api/prescriptions/:id - Get prescription detail
  http.get(`${BASE_URL}/prescriptions/:id`, ({ params }) => {
    const { id } = params
    console.log('🔵 MSW: GET /prescriptions/:id', id)

    const prescription = mockPrescriptions.find((p) => p.id === id)

    if (!prescription) {
      return HttpResponse.json({ error: 'Prescription not found' }, { status: 404 })
    }

    // Get pharmacy info
    const pharmacy = mockPharmacies.find((ph) => ph.id === prescription.pharmacyId)

    // Enrich with drug details and validation
    const drugsDetail = prescription.drugs.map((prescDrug) => {
      const drug = mockDrugs.find((d) => d.id === prescDrug.drugId)
      const allocation = pharmacy?.allocatedDrugs.find((ad) => ad.drugId === prescDrug.drugId)

      const isExpired = drug ? isDrugExpired(drug.expiry) : false
      const exceedsAllocation = allocation ? prescDrug.dosage > allocation.limit : false

      let errorMessage = ''
      if (isExpired) {
        errorMessage = `Drug is expired (expiry: ${drug?.expiry})`
      } else if (exceedsAllocation) {
        errorMessage = `Exceeds allocation (requested: ${prescDrug.dosage}, limit: ${allocation?.limit})`
      }

      return {
        drugId: prescDrug.drugId,
        drugName: drug?.name || 'Unknown',
        dosage: prescDrug.dosage,
        isExpired,
        exceedsAllocation,
        errorMessage,
      }
    })

    const detail: PrescriptionDetail = {
      ...prescription,
      pharmacyName: pharmacy?.name,
      drugsDetail,
    }

    return HttpResponse.json(detail)
  }),

  // POST /api/prescriptions/:id/fulfill - Fulfill prescription
  http.post(`${BASE_URL}/prescriptions/:id/fulfill`, ({ params }) => {
    const { id } = params
    console.log('🔵 MSW: POST /prescriptions/:id/fulfill', id)

    const prescription = mockPrescriptions.find((p) => p.id === id)

    if (!prescription) {
      return HttpResponse.json({ error: 'Prescription not found' }, { status: 404 })
    }

    // Get pharmacy info
    const pharmacy = mockPharmacies.find((ph) => ph.id === prescription.pharmacyId)

    // Validate prescription
    const errors: string[] = []

    prescription.drugs.forEach((prescDrug) => {
      const drug = mockDrugs.find((d) => d.id === prescDrug.drugId)
      const allocation = pharmacy?.allocatedDrugs.find((ad) => ad.drugId === prescDrug.drugId)

      // Check if drug exists
      if (!drug) {
        errors.push(`Drug ${prescDrug.drugId} not found`)
        return
      }

      // Check if expired
      if (isDrugExpired(drug.expiry)) {
        errors.push(`Drug ${prescDrug.drugId} (${drug.name}) is expired`)
        return
      }

      // Check allocation
      if (!allocation) {
        errors.push(`Drug ${prescDrug.drugId} (${drug.name}) not allocated to this pharmacy`)
        return
      }

      if (prescDrug.dosage > allocation.limit) {
        errors.push(
          `Drug ${prescDrug.drugId} (${drug.name}) exceeds pharmacy allocation (requested: ${prescDrug.dosage}, limit: ${allocation.limit})`,
        )
      }
    })

    // Return response
    if (errors.length > 0) {
      const response: FulfillmentResponse = {
        success: false,
        errors,
      }

      // Update prescription status
      prescription.status = 'FAILED'

      return HttpResponse.json(response, { status: 400 })
    }

    // Success
    prescription.status = 'FULFILLED'

    const response: FulfillmentResponse = {
      success: true,
    }

    return HttpResponse.json(response)
  }),
]
