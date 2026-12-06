import type { Task } from './task'
import type { LucideIcon } from 'lucide-react'

export type RecommendationCategory = 'LEARN' | 'DO' | 'GROW'

export interface Recommendation {
  id: string
  step: number
  type: RecommendationCategory
  title: string
  description: string
  rewardCents: number
  durationMinutes: number
  action: string
  tone: 'learn' | 'do' | 'grow'
  icon: LucideIcon
  taskId: Task['id'] | null
}
