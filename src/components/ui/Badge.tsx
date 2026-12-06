import type { HTMLAttributes } from 'react'

export type BadgeVariant = 'success' | 'warning' | 'error' | 'neutral'

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant
}

function Badge({ variant = 'neutral', className = '', ...props }: BadgeProps) {
  return <span {...props} className={`ui-badge ui-badge-${variant}${className ? ` ${className}` : ''}`} />
}

export default Badge