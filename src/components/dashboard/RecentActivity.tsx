import { ArrowDownLeft, BookOpen, BriefcaseBusiness, UsersRound } from 'lucide-react'
import type { Transaction } from '../../types/app'
import { formatUsd } from '../../utils/currency'
import { Card } from '../ui'
import type { Task } from '../../types/task'

const activities = [
  { title: 'Peer study session', detail: 'Learning community · Today', amount: '+$1.00', icon: UsersRound, tone: 'activity-green' },
  { title: 'Business micro-task', detail: 'Akello partner · Yesterday', amount: '+$1.00', icon: BriefcaseBusiness, tone: 'activity-blue' },
  { title: 'Digital skills lesson', detail: 'Learning path · 2 days ago', amount: '+$0.50', icon: BookOpen, tone: 'activity-lime' },
]

interface RecentActivityProps {
  transactions: Transaction[]
  tasks: Task[]
}

function RecentActivity({ transactions, tasks }: RecentActivityProps) {
  return (
    <Card id="recent-activity" className="content-card activity-card">
      <div className="section-card-heading"><div><span className="eyebrow">YOUR PROGRESS</span><h2>Recent activity</h2></div></div>
      <div className="activity-list">
        {transactions.map((transaction) => (
          <div className="activity-row" key={transaction.id}>
            <span className="activity-icon activity-green"><ArrowDownLeft size={17} /></span>
            <span className="activity-copy"><strong>{tasks.find((task) => task.id === transaction.taskId)?.title ?? 'Completed task'}</strong><small>Task reward · {new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric' }).format(new Date(transaction.createdAt))}</small></span>
            <strong className="activity-amount">+{formatUsd(transaction.amountCents)}</strong>
          </div>
        ))}
        {activities.map(({ title, detail, amount, icon: Icon, tone }) => (
          <div className="activity-row" key={title}>
            <span className={`activity-icon ${tone}`}><Icon size={17} /></span>
            <span className="activity-copy"><strong>{title}</strong><small>{detail}</small></span>
            <strong className="activity-amount">{amount}</strong>
          </div>
        ))}
      </div>
    </Card>
  )
}

export default RecentActivity