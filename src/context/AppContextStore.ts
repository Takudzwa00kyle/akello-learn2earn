import { createContext } from 'react'
import type { AppState, Transaction } from '../types/app'

export interface AppContextValue {
  state: AppState
  isProcessing: boolean
  completeTask: () => Promise<Transaction>
}

export const AppContext = createContext<AppContextValue | null>(null)
