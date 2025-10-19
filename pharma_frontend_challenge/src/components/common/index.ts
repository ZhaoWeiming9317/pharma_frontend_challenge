// Component exports
export { default as BaseTable } from './BaseTable/index.vue'
export { default as BaseForm } from './BaseForm/index.vue'
export { default as BaseDialog } from './BaseDialog/index.vue'
export { default as DataTable } from './DataTable/index.vue'
export { default as PageHeader } from './PageHeader/index.vue'

// Type exports
export type { BaseTableProps, BaseTableEmits } from './BaseTable/types'
export type { BaseFormProps, BaseFormEmits, BaseFormExpose } from './BaseForm/types'
export type { BaseDialogProps, BaseDialogEmits, BaseDialogExpose } from './BaseDialog/types'
export type { DataTableProps, DataTableEmits } from './DataTable/types'
export type { PageHeaderProps } from './PageHeader/types'

// Composable exports (for advanced usage)
export { useBaseTable } from './BaseTable/useBaseTable'
export { useBaseForm } from './BaseForm/useBaseForm'
export { useBaseDialog } from './BaseDialog/useBaseDialog'
