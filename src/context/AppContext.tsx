import { useEffect, useRef, useState, type ReactNode } from 'react'
import { toast } from 'sonner'
import type { Transaction } from '../types/app'
import { AppContext } from './AppContextStore'
import { completeExcelTask, EXCEL_TASK_ID, isTaskCompleted } from '../services/walletService'
import { loadAppState, saveAppState } from '../services/storageService'
import { simulatePaymentProcessing } from '../services/taskService'

export function AppProvider({ children }: { children: ReactNode }) {
  const [loaded] = useState(loadAppState)
  const [state, setState] = useState(loaded.state)
  const [isProcessing, setIsProcessing] = useState(false)
  const processingRef = useRef(false)
  const stateRef = useRef(loaded.state)

  useEffect(() => {
    if (loaded.error) toast.error(loaded.error)
  }, [loaded.error])

  async function completeTask(): Promise<Transaction> {
    if (processingRef.current) throw new Error('Payment processing is already in progress.')
    if (isTaskCompleted(stateRef.current, EXCEL_TASK_ID)) {
      throw new Error('This task has already been paid.')
    }

    processingRef.current = true
    setIsProcessing(true)
    try {
      await simulatePaymentProcessing()
      const result = completeExcelTask(stateRef.current)
      const persistenceError = saveAppState(result.state)
      stateRef.current = result.state
      setState(result.state)
      if (persistenceError) toast.error(persistenceError)
      return result.transaction
    } finally {
      processingRef.current = false
      setIsProcessing(false)
    }
  }

  return (
    <AppContext.Provider value={{ state, isProcessing, completeTask }}>
      {children}
    </AppContext.Provider>
  )
}
