import type { ButtonHTMLAttributes } from 'react'
import type { LucideIcon } from 'lucide-react'

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string
  icon: LucideIcon
  indicator?: boolean
}

function IconButton({
  label,
  icon: Icon,
  indicator = false,
  className = '',
  type = 'button',
  ...props
}: IconButtonProps) {
  return (
    <button
      {...props}
      type={type}
      className={`icon-button ui-icon-button${className ? ` ${className}` : ''}`}
      aria-label={label}
    >
      <Icon size={19} strokeWidth={1.8} />
      {indicator && <i aria-hidden="true" />}
    </button>
  )
}

export default IconButton
