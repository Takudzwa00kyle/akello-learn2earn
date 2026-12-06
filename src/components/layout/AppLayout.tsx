import { useEffect } from 'react'
import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import { Bell, BriefcaseBusiness, ChevronRight, LayoutDashboard, Sparkles, WalletCards } from 'lucide-react'
import { toast } from 'sonner'
import { useApp } from '../../hooks/useApp'
import { getWallet } from '../../services/walletService'
import { formatUsd } from '../../utils/currency'
import { IconButton, NavigationItem } from '../ui'

const navigation = [
  { label: 'Dashboard', mobileLabel: 'Home', to: '/', icon: LayoutDashboard, end: true },
  { label: 'AI skill assessment', mobileLabel: 'AI skills', to: '/assessment', icon: Sparkles, end: false },
  { label: 'Tasks', mobileLabel: 'Tasks', to: '/task/excel-data-entry', icon: BriefcaseBusiness, end: false },
]

function AppLayout() {
  const { state } = useApp()
  const location = useLocation()
  const navigate = useNavigate()
  useEffect(() => {
    if (location.pathname === '/' && location.hash === '#wallets') {
      document.getElementById('wallets')?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [location.hash, location.pathname])

  const title = location.pathname.startsWith('/assessment')
    ? 'Skill assessment'
    : location.pathname.startsWith('/task')
      ? 'Task details'
      : location.pathname.startsWith('/payment-success')
        ? 'Payment confirmation'
        : location.pathname.startsWith('/not-found')
          ? 'Page not found'
          : 'Student dashboard'

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <button className="brand-lockup" type="button" onClick={() => navigate('/')} aria-label="Akello home">
          <span className="brand-mark">a</span>
          <span className="brand-copy">
            <strong>akello</strong>
            <small>LEARN. DO. GROW. EARN.</small>
          </span>
        </button>

        <div className="sidebar-label">Workspace</div>
        <nav className="sidebar-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <NavigationItem key={item.to} {...item} badge={item.label === 'AI skill assessment' ? 'NEW' : undefined} />
          ))}
        </nav>

        <div className="sidebar-grow" />

        <div className="sidebar-balance">
          <div className="sidebar-balance-top">
            <span className="balance-icon"><Sparkles size={15} /></span>
            <span>Available balance</span>
          </div>
          <strong>{formatUsd(getWallet(state, 'EcoCash').balanceCents)} <small>USD CASH</small></strong>
          <button type="button" onClick={() => navigate('/')}>View wallet <ChevronRight size={14} /></button>
        </div>

        <div className="sidebar-profile">
          <div className="avatar avatar-sidebar">{state.student.name.split(' ').map((part) => part[0]).join('').slice(0, 2)}</div>
          <div className="profile-copy"><strong>{state.student.name}</strong><span>Student account</span></div>
        </div>
        <p className="demo-caption">Demo prototype · No real payments</p>
      </aside>

      <div className="main-column">
        <header className="topbar">
          <div className="mobile-brand"><span className="brand-mark">a</span><strong>akello</strong></div>
          <div className="breadcrumb"><span>Workspace</span><span className="breadcrumb-slash">/</span><strong>{title}</strong></div>
          <div className="topbar-actions">
            <span className="demo-chip"><span /> Prototype</span>
            <IconButton className="notification-button" label="Notifications" icon={Bell} indicator onClick={() => toast('You are all caught up.')} />
            <div className="avatar avatar-top" aria-label={`${state.student.name} profile`}>{state.student.name.split(' ').map((part) => part[0]).join('').slice(0, 2)}</div>
          </div>
        </header>
        <main className="page-content"><Outlet /></main>
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {navigation.map((item) => <NavigationItem key={item.to} {...item} mobile />)}
          <button type="button" className="mobile-nav-link" onClick={() => navigate('/#wallets')}>
            <WalletCards size={20} strokeWidth={1.8} />
            <span>Wallet</span>
          </button>
        </nav>
      </div>
    </div>
  )
}

export default AppLayout