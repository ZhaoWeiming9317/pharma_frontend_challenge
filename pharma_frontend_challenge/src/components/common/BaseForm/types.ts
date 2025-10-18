/**
 * BaseForm component types
 */

import type { FormRules, FormInstance } from 'element-plus'

export interface BaseFormProps {
  modelValue: Record<string, any>
  rules?: FormRules
  labelWidth?: string | number
  labelPosition?: 'left' | 'right' | 'top'
  inline?: boolean
  disabled?: boolean
  showActions?: boolean
  showSubmit?: boolean
  showReset?: boolean
  showCancel?: boolean
  submitText?: string
  resetText?: string
  cancelText?: string
  submitLoading?: boolean
}

export interface BaseFormEmits {
  (e: 'update:modelValue', value: Record<string, any>): void
  (e: 'submit', value: Record<string, any>): void
  (e: 'reset'): void
  (e: 'cancel'): void
}

export interface BaseFormExpose {
  validate: () => Promise<boolean | undefined>
  resetFields: () => void
  clearValidate: (props?: string | string[]) => void
  formRef: FormInstance | undefined
}

export const baseFormDefaultProps: Partial<BaseFormProps> = {
  labelWidth: '120px',
  labelPosition: 'right',
  inline: false,
  disabled: false,
  showActions: true,
  showSubmit: true,
  showReset: true,
  showCancel: false,
  submitText: '提交',
  resetText: '重置',
  cancelText: '取消',
  submitLoading: false,
}
