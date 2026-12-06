import type { HTMLAttributes } from 'react'

interface CardProps extends HTMLAttributes<HTMLElement> {
  as?: 'article' | 'div' | 'section'
}

export function Card({ as: Element = 'section', className = '', ...props }: CardProps) {
  return <Element {...props} className={`ui-card${className ? ` ${className}` : ''}`} />
}

export function CardHeader({ className = '', ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div {...props} className={`ui-card-header${className ? ` ${className}` : ''}`} />
}

export function CardContent({ className = '', ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div {...props} className={`ui-card-content${className ? ` ${className}` : ''}`} />
}

export function CardFooter({ className = '', ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div {...props} className={`ui-card-footer${className ? ` ${className}` : ''}`} />
}