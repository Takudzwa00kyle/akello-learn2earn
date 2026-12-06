import { ArrowUpRight, Lightbulb, Sparkles } from 'lucide-react'
import type { Recommendation } from '../../types/recommendation'
import { Card } from '../ui'

interface SkillGapCardProps {
  skill: string
  recommendation: Recommendation | null
}

function SkillGapCard({ skill, recommendation }: SkillGapCardProps) {
  return (
    <Card className="skill-gap-panel">
      <div className="skill-gap-orb"><Lightbulb size={24} /></div>
      <div className="skill-gap-copy">
        <span className="eyebrow">AI RECOMMENDS FOR YOU <Sparkles size={12} /></span>
        <h2>You need <span>{skill}.</span></h2>
        <p>Our AI assessment identified {skill} as an area where you can improve. Here are three opportunities designed to help you develop this skill while earning.</p>
      </div>
      {recommendation && <div className="skill-gap-match"><span>NEXT OPPORTUNITY</span><strong>${(recommendation.rewardCents / 100).toFixed(2)}</strong><small>{recommendation.type} · {recommendation.durationMinutes} min</small></div>}
      <ArrowUpRight className="skill-gap-arrow" size={18} />
    </Card>
  )
}

export default SkillGapCard