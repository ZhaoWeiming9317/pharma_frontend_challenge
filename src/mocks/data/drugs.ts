/**
 * Mock drug data
 */

import type { Drug } from '@/types/drug'

export const mockDrugs: Drug[] = [
  {
    id: 'D001',
    name: 'Ibuprofen',
    manufacturer: 'ACME Pharma',
    batch: 'B202403',
    expiry: '2026-01-01',
    stock: 150,
    limit: 200,
  },
  {
    id: 'D002',
    name: 'Paracetamol',
    manufacturer: 'MediCorp',
    batch: 'B202404',
    expiry: '2025-12-31',
    stock: 200,
    limit: 100,
  },
  {
    id: 'D003',
    name: 'Aspirin',
    manufacturer: 'PharmaTech',
    batch: 'B202401',
    expiry: '2024-06-30', // Expired!
    stock: 50,
    limit: 150,
  },
  {
    id: 'D004',
    name: 'Amoxicillin',
    manufacturer: 'BioMed Inc',
    batch: 'B202405',
    expiry: '2026-03-15',
    stock: 300,
    limit: 250,
  },
  {
    id: 'D005',
    name: 'Metformin',
    manufacturer: 'HealthCare Labs',
    batch: 'B202406',
    expiry: '2025-11-20',
    stock: 180,
    limit: 200,
  },
  {
    id: 'D006',
    name: 'Lisinopril',
    manufacturer: 'CardioMed',
    batch: 'B202402',
    expiry: '2024-08-10', // Expired!
    stock: 75,
    limit: 100,
  },
  {
    id: 'D007',
    name: 'Atorvastatin',
    manufacturer: 'Lipid Solutions',
    batch: 'B202407',
    expiry: '2026-05-25',
    stock: 220,
    limit: 180,
  },
  {
    id: 'D008',
    name: 'Omeprazole',
    manufacturer: 'GastroPharm',
    batch: 'B202408',
    expiry: '2025-10-30',
    stock: 160,
    limit: 150,
  },
]

// Helper function to check if drug is expired
export const isDrugExpired = (expiryDate: string): boolean => {
  return new Date(expiryDate) < new Date()
}
