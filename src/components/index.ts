// Global components exports
export { default as DataTable } from './DataTable/index.vue'
export { default as PageHeader } from './PageHeader/index.vue'
export { default as LanguageSwitcher } from './LanguageSwitcher/index.vue'
export { default as TabLayout } from './TabLayout/index.vue'

// Type exports
export type { DataTableProps, DataTableEmits } from './DataTable/types'
export type { PageHeaderProps } from './PageHeader/types'

// Composable exports (for advanced usage)
export { useDataTable } from './DataTable/useDataTable'
