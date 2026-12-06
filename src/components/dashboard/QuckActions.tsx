import { ArrowRight, ClipboardList, Coins, Sparkles } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

function QuickActions() {
  const navigate = useNavigate()
  function showEarnings() {
    document.getElementById('recent-activity')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

  return (
    <section className="quick-actions">
      <button className="quick-action-card" type="button" onClick={() => navigate('/task/excel-data-entry')}>
        <span className="quick-action-icon quick-icon-task"><ClipboardList size={19} /></span>
        <span className="quick-action-copy"><strong>Find Tasks</strong><small>Explore available ways to earn</small></span>
        <ArrowRight size={17} />
      </button>
      <button className="quick-action-card" type="button" onClick={() => navigate('/assessment')}>
        <span className="quick-action-icon quick-icon-ai"><Sparkles size={19} /></span>
        <span className="quick-action-copy"><strong>AI Skill Assessment</strong><small>Find skills that fit your goals</small></span>
        <ArrowRight size={17} />
      </button>
      <button className="quick-action-card" type="button" onClick={showEarnings}>
        <span className="quick-action-icon quick-icon-earnings"><Coins size={19} /></span>
        <span className="quick-action-copy"><strong>My Earnings</strong><small>See your recent rewards</small></span>
        <ArrowRight size={17} />
      </button>
    </section>
  )
}

export default QuickActions