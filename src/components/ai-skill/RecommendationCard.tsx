import { ArrowRight, Clock3 } from 'lucide-react'
import type { Recommendation } from '../../types/recommendation'
import { Button, MotionCard } from '../ui'
import { formatUsd } from '../../utils/currency'

interface RecommendationCardProps {
  recommendation: Recommendation
  onAction: (recommendation: Recommendation) => void
}

function RecommendationCard({ recommendation, onAction }: RecommendationCardProps) {
  const { step, type, title, description, rewardCents, durationMinutes, action, tone, icon: Icon } = recommendation
  return (
    <MotionCard className={`recommendation-card recommendation-${tone}`} aria-label={`${type}: ${title}`}>
      <div className="recommendation-card-top"><span className={`recommendation-icon icon-${tone}`}><Icon size={20} /></span><span className={`recommendation-type type-${tone}`}>{type}</span><span className="recommendation-step">{String(step).padStart(2, '0')}</span></div>
      <h3>{title}</h3>
      <p>{description}</p>
      <div className="recommendation-meta"><span className="recommendation-reward"><strong>Reward</strong><b>{formatUsd(rewardCents)} <small>USD</small></b></span><span><strong>Duration</strong><b><Clock3 size={14} /> {durationMinutes} min</b></span></div>
      <Button
        variant="ghost"
        className={`recommendation-button button-${tone}`}
        aria-label={`${action}: ${title}`}
        onClick={() => onAction(recommendation)}
      >
        {action}<ArrowRight size={16} />
      </Button>
    </MotionCard>
  )
}

export default RecommendationCard