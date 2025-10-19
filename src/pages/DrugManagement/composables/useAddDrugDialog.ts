/**
 * Add drug dialog state management composable
 */

import { ref } from 'vue'

export const useAddDrugDialog = () => {
  const visible = ref(false)
  const submitting = ref(false)

  const open = () => {
    visible.value = true
  }

  const close = () => {
    visible.value = false
  }

  return {
    visible,
    submitting,
    open,
    close,
  }
}
