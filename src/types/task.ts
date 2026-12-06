export type TaskStatus = 'available' | 'completed'

export interface Task {
  id: string
  title: string
  businessName: string
  description: string
  rewardCents: number
  durationMinutes: number
  status: TaskStatus
}