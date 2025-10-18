/**
 * BaseDialog composable - handles dialog logic
 * Similar to React custom hooks
 */

import { computed } from 'vue'
import type { BaseDialogProps, BaseDialogEmits, BaseDialogExpose } from './types'

export function useBaseDialog(props: BaseDialogProps, emit: BaseDialogEmits) {
  const dialogVisible = computed({
    get: () => props.modelValue,
    set: (value: boolean) => {
      emit('update:modelValue', value)
      if (!value) {
        emit('close')
      }
    },
  })

  const handleConfirm = () => {
    emit('confirm')
  }

  const handleCancel = () => {
    dialogVisible.value = false
    emit('cancel')
  }

  const handleBeforeClose = (done: () => void) => {
    if (props.beforeClose) {
      props.beforeClose(done)
    } else {
      done()
    }
  }

  // Expose methods for parent components
  const open = () => {
    dialogVisible.value = true
  }

  const close = () => {
    dialogVisible.value = false
  }

  const expose: BaseDialogExpose = {
    open,
    close,
  }

  return {
    dialogVisible,
    handleConfirm,
    handleCancel,
    handleBeforeClose,
    expose,
  }
}
