/**
 * Mock pharmacy data
 */

import type { Pharmacy } from '@/types/pharmacy'

export const mockPharmacies: Pharmacy[] = [
  {
    id: 'PH001',
    name: 'Chengdu Main Branch',
    allocatedDrugs: [
      { drugId: 'D001', drugName: 'Ibuprofen', limit: 200 },
      { drugId: 'D002', drugName: 'Paracetamol', limit: 100 },
      { drugId: 'D004', drugName: 'Amoxicillin', limit: 250 },
      { drugId: 'D007', drugName: 'Atorvastatin', limit: 180 },
    ],
  },
  {
    id: 'PH002',
    name: 'Beijing Central Pharmacy',
    allocatedDrugs: [
      { drugId: 'D001', drugName: 'Ibuprofen', limit: 150 },
      { drugId: 'D003', drugName: 'Aspirin', limit: 150 },
      { drugId: 'D005', drugName: 'Metformin', limit: 200 },
      { drugId: 'D008', drugName: 'Omeprazole', limit: 150 },
    ],
  },
  {
    id: 'PH003',
    name: 'Shanghai East District',
    allocatedDrugs: [
      { drugId: 'D002', drugName: 'Paracetamol', limit: 100 },
      { drugId: 'D004', drugName: 'Amoxicillin', limit: 200 },
      { drugId: 'D006', drugName: 'Lisinopril', limit: 100 },
    ],
  },
  {
    id: 'PH004',
    name: 'Guangzhou South Clinic',
    allocatedDrugs: [
      { drugId: 'D001', drugName: 'Ibuprofen', limit: 180 },
      { drugId: 'D005', drugName: 'Metformin', limit: 150 },
      { drugId: 'D007', drugName: 'Atorvastatin', limit: 160 },
      { drugId: 'D008', drugName: 'Omeprazole', limit: 120 },
    ],
  },
]
