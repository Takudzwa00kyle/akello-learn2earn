import { AlertCircle } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import AISkillHeader from '../components/ai-skill/AISkillHeader'
import RecommendationCard from '../components/ai-skill/RecommendationCard'
import SkillGapCard from '../components/ai-skill/SkillGapCard'
import { useApp } from '../hooks/useApp'
import { useRecommendations } from '../hooks/useRecommendations'
import { getSkillGapSummary } from '../services/aiService'
import type { Recommendation } from '../types/recommendation'

function AISkill() {
  const navigate = useNavigate()
  const { state } = useApp()
  const recommendations = useRecommendations()
  const skillGap = getSkillGapSummary(state.student.id)

  function handleAction(recommendation: Recommendation) {
    if (recommendation.taskId) navigate(`/task/${recommendation.taskId}`)
    else toast(`${recommendation.type === 'LEARN' ? 'The Excel lesson' : 'Student teaching'} is not available in this prototype yet.`)
  }

  return (
    <div className="page-stack assessment-page">
      <AISkillHeader />
      {skillGap ? (
        <SkillGapCard skill={skillGap.skill} recommendation={recommendations.find((item) => item.type === 'DO') ?? null} />
      ) : (
        <div className="recommendation-empty"><AlertCircle size={18} /><span>No skill assessment is available for this student yet.</span></div>
      )}
      <section className="section-block recommendation-section">
        <div className="section-heading-row recommendation-heading"><div><span className="eyebrow">YOUR PERSONAL LEARNING PATH</span><h2>Three steps. One new skill.</h2><p>Move at your own pace. Every step brings you closer to a new opportunity.</p></div><span className="path-progress">{String(recommendations.length).padStart(2, '0')} <i /> 03</span></div>
        <div className="recommendation-grid">
          {recommendations.map((recommendation) => <RecommendationCard key={recommendation.id} recommendation={recommendation} onAction={handleAction} />)}
        </div>
      </section>
      <div className="ai-disclaimer"><span className="ai-disclaimer-icon"><AlertCircle size={16} /></span> AI-powered recommendations are a prototype generated from simulated assessment data. No real machine-learning model is connected.</div>
    </div>
  )
}

export default AISkill