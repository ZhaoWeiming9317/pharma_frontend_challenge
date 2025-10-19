/**
 * Add drug dialog state management composable
 */

import { ref } from 'vue'

export const useAddDrugDialog = () => {
  const visible = ref(false)
  const submitting = ref(false)

  /**
   * Open add drug dialog
   */
  const open = () => {
    visible.value = true
  }

  /**
   * Close add drug dialog
   */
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
