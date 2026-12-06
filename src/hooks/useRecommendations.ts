import { useMemo } from 'react'
import { getSkillRecommendations } from '../services/aiService'
import { useApp } from './useApp'

export function useRecommendations() {
  const { state } = useApp()
  return useMemo(
    () => getSkillRecommendations(state.tasks, state.student.id),
    [state.student.id, state.tasks],
  )
}