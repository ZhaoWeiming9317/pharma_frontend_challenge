import { describe, it, expect, vi } from 'vitest'
import { useDataTable } from '../useDataTable'
import type { DataTableEmits } from '../types'

describe('useDataTable', () => {
  it('should emit selection-change event', () => {
    const emit = vi.fn() as unknown as DataTableEmits
    const { handleSelectionChange } = useDataTable(emit)

    const mockSelection = [{ id: 1 }, { id: 2 }]
    handleSelectionChange(mockSelection)

    expect(emit).toHaveBeenCalledWith('selection-change', mockSelection)
  })

  it('should emit row-click event', () => {
    const emit = vi.fn() as unknown as DataTableEmits
    const { handleRowClick } = useDataTable(emit)

    const mockRow = { id: 1, name: 'Test' }
    const mockColumn = { property: 'name' }
    const mockEvent = new Event('click')

    handleRowClick(mockRow, mockColumn, mockEvent)

    expect(emit).toHaveBeenCalledWith('row-click', mockRow, mockColumn, mockEvent)
  })

  it('should emit page-change event', () => {
    const emit = vi.fn() as unknown as DataTableEmits
    const { handleCurrentChange } = useDataTable(emit)

    handleCurrentChange(2)

    expect(emit).toHaveBeenCalledWith('page-change', 2)
  })

  it('should emit size-change event', () => {
    const emit = vi.fn() as unknown as DataTableEmits
    const { handleSizeChange } = useDataTable(emit)

    handleSizeChange(50)

    expect(emit).toHaveBeenCalledWith('size-change', 50)
  })
})
