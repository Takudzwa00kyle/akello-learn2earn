import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../hooks/useApp'
import { EXCEL_TASK_ID, getWallet, isTaskCompleted } from '../services/walletService'
import BalanceCard from '../components/dashboard/BalanceCard'
import Leaderboard from '../components/dashboard/Leaderboard'
import QuickActions from '../components/dashboard/QuckActions'
import RecentActivity from '../components/dashboard/RecentActivity'
import WalletCard from '../components/dashboard/WalletCard'
import { Button } from '../components/ui'
import { mockLeaderboard } from '../data/mockLeaderboard'

function Dashboard() {
  const { state } = useApp()
  const navigate = useNavigate()
  const taskCompleted = isTaskCompleted(state, EXCEL_TASK_ID)
  const todayLabel = new Intl.DateTimeFormat('en-ZW', { weekday: 'long', month: 'long', day: 'numeric' }).format(new Date())

  return (
    <div className="page-stack dashboard-page">
      <section className="welcome-row">
        <div>
          <div className="welcome-kicker"><span className="welcome-sun">✳</span> {todayLabel.toUpperCase()}</div>
          <h1>Welcome back, {state.student.name.split(' ')[0]}<span className="greeting-period">!</span></h1>
          <p>Every small step takes you somewhere meaningful.</p>
        </div>
        <Button variant="outline" onClick={() => navigate('/assessment')}>
          Explore learning paths <ArrowRight size={16} />
        </Button>
      </section>

      <section className="hero-message">
        <div className="hero-message-copy"><span className="eyebrow hero-eyebrow">YOUR AKELLO JOURNEY</span><h2>Your potential.<br /><span>Put to work.</span></h2><p>Learn something useful. Earn something real.</p></div>
        <div className="hero-message-art" aria-hidden="true">
          <div className="hero-orbit orbit-a" /><div className="hero-orbit orbit-b" />
          <span className="hero-art-spark spark-a">✳</span><span className="hero-art-spark spark-b">✳</span>
          <div className="hero-art-card"><span className="hero-art-check"><CheckCircle2 size={17} /></span><span><small>YOUR NEXT STEP</small><strong>{taskCompleted ? 'Keep growing' : 'Excel skills'}</strong></span><ArrowRight size={17} /></div>
          <div className="hero-art-note">LEARN <span>·</span> DO <span>·</span> GROW <span>·</span> EARN</div>
        </div>
      </section>

      <BalanceCard
        balanceCents={getWallet(state, 'EcoCash').balanceCents}
        ecoCashCents={getWallet(state, 'EcoCash').balanceCents}
        caimexCents={getWallet(state, 'CAIMEX').balanceCents}
      />

      <section className="section-block" id="wallets">
        <div className="section-heading-row"><div><span className="eyebrow">YOUR MONEY, YOUR WAY</span><h2>Digital wallets</h2></div><span className="connected-total"><i /> Cash + demo tokens</span></div>
        <div className="wallet-grid">
          <WalletCard wallet={getWallet(state, 'EcoCash')} tone="green" />
          <WalletCard wallet={getWallet(state, 'CAIMEX')} tone="lime" />
        </div>
      </section>

      <section className="dashboard-lower-grid">
        <RecentActivity transactions={state.transactions} tasks={state.tasks} />
        <Leaderboard entries={mockLeaderboard} />
      </section>

      <section className="section-block quick-section">
        <div className="section-heading-row"><div><span className="eyebrow">MAKE YOUR NEXT MOVE</span><h2>Quick actions</h2></div></div>
        <QuickActions />
      </section>
      <p className="prototype-disclaimer">Akello Learn2Earn is a functional prototype. Wallets and rewards shown here are simulated.</p>
    </div>
  )
}

export default Dashboard