import { ref } from 'vue'
import type { Drug } from '@/types/drug'

export function useEditDrugDialog() {
  const visible = ref(false)
  const submitting = ref(false)
  const drug = ref<Drug | null>(null)

  const open = (drugData: Drug) => {
    drug.value = drugData
    visible.value = true
  }

  const close = () => {
    visible.value = false
    drug.value = null
    submitting.value = false
  }

  return {
    visible,
    submitting,
    drug,
    open,
    close,
  }
}
