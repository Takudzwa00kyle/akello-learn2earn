import { ArrowDownLeft, ArrowUpRight, Sparkles, Wallet } from 'lucide-react'
import { formatUsd } from '../../utils/currency'
import { Button } from '../ui'

interface BalanceCardProps {
  balanceCents: number
  ecoCashCents: number
  caimexCents: number
}

function BalanceCard({ balanceCents, ecoCashCents, caimexCents }: BalanceCardProps) {
  return (
    <section className="balance-panel">
      <div className="balance-panel-content">
        <div className="balance-label"><span className="balance-spark"><Sparkles size={14} /></span> AVAILABLE BALANCE · ECOCASH CASH</div>
        <div className="balance-amount">{formatUsd(balanceCents)}<span>USD</span></div>
        <p className="balance-note"><span className="balance-dot" /> Cash balance only · CAIMEX tokens shown separately</p>
        <div className="balance-actions">
          <Button variant="light" onClick={() => document.getElementById('wallets')?.scrollIntoView({ behavior: 'smooth' })}>
            <Wallet size={16} /> View wallets
          </Button>
          <span className="balance-updated">Updated just now</span>
        </div>
      </div>
      <div className="balance-decoration" aria-hidden="true">
        <div className="decoration-ring ring-one" /><div className="decoration-ring ring-two" />
        <div className="balance-mini-card"><span><ArrowDownLeft size={15} /></span><div><small>EcoCash</small><strong>{formatUsd(ecoCashCents)}</strong></div></div>
        <div className="balance-mini-card mini-card-second"><span><ArrowUpRight size={15} /></span><div><small>CAIMEX TOKENS · DEMO</small><strong>{formatUsd(caimexCents)} <small>token value</small></strong></div></div>
      </div>
    </section>
  )
}

export default BalanceCard