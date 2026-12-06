import { useRef, useState, type ChangeEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDownToLine, ArrowLeft, ArrowRight, Check, CheckCircle2, Clock3, FileSpreadsheet, FileUp, LoaderCircle, ShieldCheck, Sparkles } from 'lucide-react'
import { Navigate, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { useApp } from '../hooks/useApp'
import { sourceWorkbookRows, downloadSourceWorkbook, simulateUploadValidation } from '../services/taskService'
import { EXCEL_TASK_ID, isTaskCompleted } from '../services/walletService'
import { formatUsd } from '../utils/currency'
import { Button, Card } from '../components/ui'

function TaskDetails() {
  const navigate = useNavigate()
  const { state, isProcessing, completeTask } = useApp()
  const fileInput = useRef<HTMLInputElement>(null)
  const task = state.tasks.find((candidate) => candidate.id === EXCEL_TASK_ID)
  const alreadyCompleted = isTaskCompleted(state, EXCEL_TASK_ID)
  const [fileName, setFileName] = useState('No file selected')
  const [isValidating, setIsValidating] = useState(false)
  const [isValidated, setIsValidated] = useState(false)

  if (!task) return <Navigate to="/not-found" replace />

  async function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const input = event.currentTarget
    const file = input.files?.[0]
    if (!file) return
    setIsValidating(true)
    setIsValidated(false)
    setFileName(file.name)
    try {
      await simulateUploadValidation(file)
      setIsValidated(true)
      toast.success('File uploaded and validated.')
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'The file could not be validated.')
    } finally {
      setIsValidating(false)
      input.value = ''
    }
  }

  async function handleCompleteTask() {
    try {
      await completeTask()
      navigate('/payment-success')
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Payment could not be completed.')
    }
  }

  return (
    <div className="page-stack task-page">
      <button type="button" className="back-link" onClick={() => navigate('/assessment')}><ArrowLeft size={16} /> Back to skill assessment</button>
      <div className="task-page-heading">
        <div><span className="eyebrow">DO · BUSINESS MICRO-TASK</span><h1>{task.title}</h1><p>Put your Excel skills to work with a real-world practice task.</p></div>
        <span className={`task-status ${alreadyCompleted ? 'status-complete' : ''}`}><i /> {alreadyCompleted ? 'Completed' : 'Ready to complete'}</span>
      </div>
      <div className="task-layout">
        <div className="task-main-column">
          <Card className="content-card task-brief-card">
            <div className="task-business"><span className="business-logo">A</span><span><small>BUSINESS PARTNER</small><strong>{task.businessName}</strong></span><span className="verified-partner"><CheckCircle2 size={14} /> Verified</span></div>
            <div className="task-description"><h2>Your task</h2><p>{task.description}</p></div>
            <div className="task-facts"><span><Clock3 size={16} /><small>ESTIMATED TIME</small><strong>{task.durationMinutes} min</strong></span><span><Sparkles size={16} /><small>SKILL LEVEL</small><strong>Beginner</strong></span><span><ShieldCheck size={16} /><small>PAYMENT</small><strong>Simulated</strong></span></div>
          </Card>

          <Card className="content-card source-card">
            <div className="source-card-heading"><div><span className="eyebrow">STEP 01</span><h2>Start with the source file</h2><p>Use this file to check each of your 20 product entries.</p></div><div className="file-type-icon"><FileSpreadsheet size={22} /></div></div>
            <div className="download-file-row"><span className="file-icon"><FileSpreadsheet size={20} /></span><span className="file-copy"><strong>Product records.xlsx</strong><small>Excel workbook · 20 product records</small></span><Button variant="outline" className="button-small" onClick={downloadSourceWorkbook}><ArrowDownToLine size={15} /> Download file</Button></div>
            <div className="workbook-preview">
              <div className="preview-table-title"><span>WORKBOOK PREVIEW</span><span>Product records <i /></span></div>
              <div className="table-scroll"><table><thead><tr>{sourceWorkbookRows[0].map((heading) => <th key={heading}>{heading}</th>)}</tr></thead><tbody>{sourceWorkbookRows.slice(1, 4).map((row) => <tr key={row[0]}>{row.map((cell, index) => <td key={`${row[0]}-${index}`}>{cell}</td>)}</tr>)}</tbody></table></div>
              <div className="preview-more">Showing 3 sample rows <span>·</span> 20 records total</div>
            </div>
          </Card>

          <Card className="content-card submission-card">
            <div className="source-card-heading"><div><span className="eyebrow">STEP 02</span><h2>Upload your completed work</h2><p>Choose your finished workbook. We’ll check it before you complete the task.</p></div><div className="file-type-icon upload-type-icon"><FileUp size={21} /></div></div>
            <input ref={fileInput} className="visually-hidden" type="file" accept=".xlsx,.xls,.csv" onChange={handleFileChange} aria-label="Choose completed workbook" />
            <button type="button" className={`upload-file-row${isValidated ? ' upload-valid' : ''}`} onClick={() => fileInput.current?.click()} disabled={isValidating || isProcessing || alreadyCompleted}>
              <span className="upload-file-icon">{isValidating ? <LoaderCircle className="spin" size={20} /> : isValidated ? <CheckCircle2 size={20} /> : <FileUp size={20} />}</span>
              <span className="file-copy"><strong>{fileName}</strong><small>{isValidating ? 'Uploading and checking your file…' : isValidated ? 'Demo submission · Simulated validation' : 'Select a workbook to upload'}</small></span>
              <span className="upload-replace">{isValidating ? 'Please wait' : alreadyCompleted ? 'Submitted' : 'Replace file'}</span>
            </button>
            <div className="validation-panel">
              <div className="validation-heading"><span><CheckCircle2 size={17} /> VALIDATION SUMMARY</span><span className={`validation-state${isValidated ? ' validation-ready' : ''}`}>{isValidating ? 'CHECKING' : isValidated ? 'ALL CHECKS PASSED' : 'NEEDS FILE'}</span></div>
              <div className="validation-grid">
                <span><Check size={14} /> 20 of 20 records entered</span>
                <span><Check size={14} /> No missing cells or duplicate records</span>
                <span><Check size={14} /> Workbook format validated</span>
              </div>
              <p>{isValidated ? 'Ready to complete.' : 'Upload your workbook to run the simulated checks.'}</p>
            </div>
          </Card>
        </div>

        <aside className="task-side-column">
          <Card className="reward-card"><div className="reward-card-top"><span className="reward-icon"><Sparkles size={17} /></span><span>TASK REWARD</span></div><strong>{formatUsd(task.rewardCents)} <small>USD</small></strong><p>Paid to your EcoCash wallet</p><div className="reward-divider" /><div className="reward-info"><span>Payment method</span><strong><span className="ecocash-dot">E</span> EcoCash</strong></div><div className="reward-info"><span>Payment timing</span><strong>On completion</strong></div></Card>
          <div className="task-payment-note"><ShieldCheck size={17} /><span><strong>Safe & straightforward</strong><small>Your task reward is simulated and added to your demo wallet after completion.</small></span></div>
          <div className="completion-action"><button type="button" className="button button-primary complete-task-button" onClick={alreadyCompleted ? () => navigate('/payment-success') : handleCompleteTask} disabled={(!isValidated && !alreadyCompleted) || isValidating || isProcessing}>{isProcessing ? <><LoaderCircle className="spin" size={17} /> Processing payment…</> : alreadyCompleted ? <>View payment confirmation <ArrowRight size={17} /></> : <>Complete task <ArrowRight size={17} /></>}</button><p><ShieldCheck size={14} /> {alreadyCompleted ? 'Reward paid · No duplicate payments' : 'Review your work before completing'}</p></div>
          <div className="task-trust"><CheckCircle2 size={15} /><span>Every completed task helps build your skills and your wallet.</span></div>
        </aside>
      </div>
      <AnimatePresence>{isProcessing && <motion.div className="processing-notice" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }}><LoaderCircle className="spin" size={17} /> Securely processing your demo payment…</motion.div>}</AnimatePresence>
    </div>
  )
}

export default TaskDetails