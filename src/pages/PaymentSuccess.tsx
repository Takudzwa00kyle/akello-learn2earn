import { ArrowLeft, ArrowRight, Check, CheckCircle2, Download, Sparkles } from 'lucide-react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useApp } from '../hooks/useApp'
import { downloadReceipt } from '../services/taskService'
import { getWalletBalanceCents } from '../services/walletService'
import { formatUsd } from '../utils/currency'
import { Button, Card } from '../components/ui'
import { motion, useReducedMotion } from 'framer-motion'

function PaymentSuccess() {
  const { state } = useApp()
  const navigate = useNavigate()
  const prefersReducedMotion = useReducedMotion()
  const transaction = state.transactions[0]

  if (!transaction) return <Navigate to="/" replace />

  return (
    <div className="success-page">
      <button className="back-link success-back" type="button" onClick={() => navigate('/task/excel-data-entry')}><ArrowLeft size={16} /> Back to task</button>
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 12, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: prefersReducedMotion ? 0.01 : 0.32, ease: 'easeOut' }}
      >
      <Card as="article" className="success-card">
        <div className="success-confetti" aria-hidden="true"><span>✳</span><span>✦</span><span>✳</span><span>·</span></div>
        <div className="success-check"><Check size={31} strokeWidth={2.2} /></div>
        <span className="eyebrow success-eyebrow"><Sparkles size={13} /> TASK COMPLETE</span>
        <h1>Congratulations!</h1>
        <p className="success-subtitle">Your hard work just paid off.</p>
        <div className="paid-amount"><strong>{formatUsd(transaction.amountCents)}</strong><span>SIMULATED ECOCASH PAYMENT</span></div>
        <div className="receipt-details">
          <div><span>Transaction reference</span><strong className="transaction-reference">{transaction.reference}</strong></div>
          <div><span>Payment destination</span><strong>EcoCash · +263 •• ••• 4821</strong></div>
          <div><span>Payment amount</span><strong>{formatUsd(transaction.amountCents)} USD</strong></div>
          <div><span>Completion status</span><strong className="completed-status"><i /> Completed</strong></div>
        </div>
        <div className="new-balance"><div><span>UPDATED ECOCASH BALANCE</span><strong>{formatUsd(getWalletBalanceCents(state, 'EcoCash'))} <small>USD</small></strong></div><span className="new-balance-icon"><CheckCircle2 size={22} /></span></div>
        <div className="success-actions">
          <Button onClick={() => navigate('/')}>Back to dashboard <ArrowRight size={16} /></Button>
          <Button variant="outline" onClick={() => downloadReceipt(transaction.reference, transaction.amountCents, getWalletBalanceCents(state, 'EcoCash'))}><Download size={16} /> Download receipt</Button>
        </div>
        <p className="receipt-demo-note">This is a simulated payment. No real money was transferred.</p>
      </Card>
      </motion.div>
    </div>
  )
}

export default PaymentSuccess
