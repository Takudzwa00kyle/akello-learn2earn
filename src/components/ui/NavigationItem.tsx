import { NavLink } from 'react-router-dom'
import type { LucideIcon } from 'lucide-react'

interface NavigationItemProps {
  to: string
  label: string
  mobileLabel?: string
  icon: LucideIcon
  end?: boolean
  mobile?: boolean
  badge?: string
}

function NavigationItem({
  to,
  label,
  mobileLabel,
  icon: Icon,
  end = false,
  mobile = false,
  badge,
}: NavigationItemProps) {
  const className = mobile ? 'mobile-nav-link' : 'ui-navigation-item nav-link'
  return (
    <NavLink to={to} end={end} className={className}>
      <Icon size={mobile ? 20 : 19} strokeWidth={1.8} />
      <span>{mobile ? mobileLabel ?? label : label}</span>
      {!mobile && badge && <span className="nav-new">{badge}</span>}
    </NavLink>
  )
}

export default NavigationItem
