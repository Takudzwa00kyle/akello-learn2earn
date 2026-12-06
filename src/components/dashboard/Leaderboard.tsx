import { Crown, Medal } from 'lucide-react'
import type { LeaderboardEntry } from '../../types/leaderboard'
import { formatUsd } from '../../utils/currency'
import { Card } from '../ui'

interface LeaderboardProps {
  entries: LeaderboardEntry[]
}

const rankTones = ['gold', 'silver', 'bronze'] as const

function Leaderboard({ entries }: LeaderboardProps) {
  return (
    <Card className="content-card leaderboard-card">
      <div className="section-card-heading"><div><span className="eyebrow">THIS WEEK</span><h2>Top student earners</h2></div><span className="leaderboard-icon"><Crown size={18} /></span></div>
      <div className="leader-list">
        {entries.slice(0, 3).map((entry) => (
          <div className="leader-row" key={entry.id}>
            <span className={`leader-rank rank-${rankTones[entry.rank - 1] ?? 'bronze'}`}>{entry.rank === 1 ? <Medal size={16} /> : `0${entry.rank}`}</span>
            <span className={`leader-avatar leader-avatar-${rankTones[entry.rank - 1] ?? 'bronze'}`}>{entry.initials}</span>
            <strong>{entry.name}</strong>
            <span className="leader-amount">{formatUsd(entry.earningsCents)}</span>
          </div>
        ))}
      </div>
      <div className="leaderboard-footer"><span>Keep learning, keep earning.</span><span className="leaderboard-spark">✳</span></div>
    </Card>
  )
}

export default Leaderboard