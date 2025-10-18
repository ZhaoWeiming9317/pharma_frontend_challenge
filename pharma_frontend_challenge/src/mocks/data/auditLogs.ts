/**
 * Mock audit log data
 */

import type { AuditLog } from '@/types/audit'

export const mockAuditLogs: AuditLog[] = [
  {
    id: 'AL001',
    prescriptionId: 'RX002',
    patientId: 'P002',
    pharmacyId: 'PH001',
    status: 'SUCCESS',
    drugsRequested: [{ drugId: 'D004', dosage: 200 }],
    drugsDispensed: [{ drugId: 'D004', dosage: 200 }],
    createdAt: '2025-10-14T14:25:00Z',
  },
  {
    id: 'AL002',
    prescriptionId: 'RX006',
    patientId: 'P001',
    pharmacyId: 'PH002',
    status: 'FAILED',
    drugsRequested: [
      { drugId: 'D001', dosage: 180 },
      { drugId: 'D008', dosage: 120 },
    ],
    drugsDispensed: [],
    failureReasons: ['Drug D001 exceeds pharmacy allocation (requested: 180, limit: 150)'],
    createdAt: '2025-10-12T13:35:00Z',
  },
  {
    id: 'AL003',
    prescriptionId: 'RX005',
    patientId: 'P005',
    pharmacyId: 'PH004',
    status: 'SUCCESS',
    drugsRequested: [
      { drugId: 'D007', dosage: 140 },
      { drugId: 'D008', dosage: 100 },
    ],
    drugsDispensed: [
      { drugId: 'D007', dosage: 140 },
      { drugId: 'D008', dosage: 100 },
    ],
    createdAt: '2025-10-13T16:05:00Z',
  },
  {
    id: 'AL004',
    prescriptionId: 'RX007',
    patientId: 'P006',
    pharmacyId: 'PH001',
    status: 'FAILED',
    drugsRequested: [{ drugId: 'D003', dosage: 100 }],
    drugsDispensed: [],
    failureReasons: ['Drug D003 is expired (expiry: 2024-06-30)'],
    createdAt: '2025-10-11T10:15:00Z',
  },
  {
    id: 'AL005',
    prescriptionId: 'RX008',
    patientId: 'P007',
    pharmacyId: 'PH003',
    status: 'SUCCESS',
    drugsRequested: [
      { drugId: 'D002', dosage: 90 },
      { drugId: 'D004', dosage: 180 },
    ],
    drugsDispensed: [
      { drugId: 'D002', dosage: 90 },
      { drugId: 'D004', dosage: 180 },
    ],
    createdAt: '2025-10-10T15:40:00Z',
  },
]
