/**
 * Mock prescription data
 */

import type { Prescription } from '@/types/prescription'

export const mockPrescriptions: Prescription[] = [
  {
    id: 'RX001',
    patientId: 'P001',
    patientName: 'Zhang Wei',
    pharmacyId: 'PH001',
    drugs: [
      { drugId: 'D001', dosage: 150 },
      { drugId: 'D002', dosage: 80 },
    ],
    status: 'PENDING',
    createdAt: '2025-10-15T10:30:00Z',
  },
  {
    id: 'RX002',
    patientId: 'P002',
    patientName: 'Li Ming',
    pharmacyId: 'PH001',
    drugs: [
      { drugId: 'D004', dosage: 200 },
    ],
    status: 'FULFILLED',
    createdAt: '2025-10-14T14:20:00Z',
  },
  {
    id: 'RX003',
    patientId: 'P003',
    patientName: 'Wang Fang',
    pharmacyId: 'PH002',
    drugs: [
      { drugId: 'D003', dosage: 100 }, // Expired drug!
      { drugId: 'D005', dosage: 150 },
    ],
    status: 'PENDING',
    createdAt: '2025-10-16T09:15:00Z',
  },
  {
    id: 'RX004',
    patientId: 'P004',
    patientName: 'Liu Qiang',
    pharmacyId: 'PH003',
    drugs: [
      { drugId: 'D002', dosage: 120 }, // Exceeds allocation (limit: 100)
    ],
    status: 'PENDING',
    createdAt: '2025-10-17T11:45:00Z',
  },
  {
    id: 'RX005',
    patientId: 'P005',
    patientName: 'Chen Jing',
    pharmacyId: 'PH004',
    drugs: [
      { drugId: 'D007', dosage: 140 },
      { drugId: 'D008', dosage: 100 },
    ],
    status: 'FULFILLED',
    createdAt: '2025-10-13T16:00:00Z',
  },
  {
    id: 'RX006',
    patientId: 'P001',
    patientName: 'Zhang Wei',
    pharmacyId: 'PH002',
    drugs: [
      { drugId: 'D001', dosage: 180 }, // Exceeds allocation (limit: 150)
      { drugId: 'D008', dosage: 120 },
    ],
    status: 'FAILED',
    createdAt: '2025-10-12T13:30:00Z',
  },
]
