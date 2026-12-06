import type { Task } from '../types/task'

export const mockTasks: Task[] = [
  {
    id: 'excel-data-entry',
    title: 'Excel Data Entry Task',
    businessName: 'Akello Business Partner',
    description:
      'Enter 20 product records into the Excel template. Check product names, quantities and unit prices against the source file.',
    rewardCents: 100,
    durationMinutes: 20,
    status: 'available',
  },
]