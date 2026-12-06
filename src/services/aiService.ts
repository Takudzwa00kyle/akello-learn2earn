import { BookOpen, FileSpreadsheet, UsersRound } from 'lucide-react'
import type { Recommendation } from '../types/recommendation'
import type { Task } from '../types/task'

interface SkillAssessment {
  studentId: string
  strengths: string[]
  skillGaps: string[]
}

const demoAssessments: Record<string, SkillAssessment> = {
  'student-tariro-moyo': {
    studentId: 'student-tariro-moyo',
    strengths: ['Communication', 'Collaboration'],
    skillGaps: ['Excel'],
  },
}

export function getSkillRecommendations(tasks: Task[], studentId: string): Recommendation[] {
  const assessment = demoAssessments[studentId]
  if (!assessment) return []

  const excelTask = tasks.find((task) => task.id === 'excel-data-entry')
  if (!excelTask) return []

  return [
    {
      id: 'excel-learn',
      step: 1,
      type: 'LEARN',
      title: 'Master Excel Basics',
      description: 'Watch a guided Excel lesson on Akello and strengthen your spreadsheet skills.',
      rewardCents: 50,
      durationMinutes: 10,
      action: 'Start Learning',
      tone: 'learn',
      icon: BookOpen,
      taskId: null,
    },
    {
      id: 'excel-do',
      step: 2,
      type: 'DO',
      title: excelTask.title,
      description: 'Complete a practical Excel-related task posted by a business.',
      rewardCents: excelTask.rewardCents,
      durationMinutes: excelTask.durationMinutes,
      action: 'View Task',
      tone: 'do',
      icon: FileSpreadsheet,
      taskId: excelTask.id,
    },
    {
      id: 'excel-grow',
      step: 3,
      type: 'GROW',
      title: 'Teach Excel to Another Student',
      description: 'Share your knowledge by helping another student understand Excel.',
      rewardCents: 150,
      durationMinutes: 30,
      action: 'Start Teaching',
      tone: 'grow',
      icon: UsersRound,
      taskId: null,
    },
  ]
}

export function getSkillGapSummary(studentId: string): { skill: string; strengths: string[] } | null {
  const assessment = demoAssessments[studentId]
  const skill = assessment?.skillGaps[0]
  return skill ? { skill, strengths: assessment.strengths } : null
}