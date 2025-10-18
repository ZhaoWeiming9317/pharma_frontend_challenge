/**
 * BaseForm composable - handles form logic
 * Similar to React custom hooks
 */

import { ref } from 'vue'
import type { FormInstance } from 'element-plus'
import type { BaseFormProps, BaseFormEmits, BaseFormExpose } from './types'

export function useBaseForm(props: BaseFormProps, emit: BaseFormEmits) {
  const formRef = ref<FormInstance>()

  const handleSubmit = async () => {
    if (!formRef.value) return

    try {
      await formRef.value.validate()
      emit('submit', props.modelValue)
    } catch (error) {
      console.error('Form validation failed:', error)
    }
  }

  const handleReset = () => {
    formRef.value?.resetFields()
    emit('reset')
  }

  const handleCancel = () => {
    emit('cancel')
  }

  // Expose methods for parent components
  const validate = async () => {
    return formRef.value?.validate()
  }

  const resetFields = () => {
    formRef.value?.resetFields()
  }

  const clearValidate = (props?: string | string[]) => {
    formRef.value?.clearValidate(props)
  }

  const expose: BaseFormExpose = {
    validate,
    resetFields,
    clearValidate,
    get formRef() {
      return formRef.value
    },
  }

  return {
    formRef,
    handleSubmit,
    handleReset,
    handleCancel,
    expose,
  }
}
