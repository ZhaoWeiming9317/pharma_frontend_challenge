/**
 * PageHeader component types
 * Unified page header with title and actions
 */

export interface PageHeaderProps {
  // Title
  title: string
  subtitle?: string
  
  // Card props
  showCard?: boolean
  cardShadow?: 'always' | 'hover' | 'never'
  
  // Layout
  align?: 'left' | 'center' | 'space-between'
}

export const pageHeaderDefaultProps: Partial<PageHeaderProps> = {
  showCard: true,
  cardShadow: 'never',
  align: 'space-between',
}
