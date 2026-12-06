import type { AppState } from '../types/app'
import { mockStudent } from './mockStudent'
import { mockTasks } from './mockTasks'
import { mockWallets } from './mockWallet'

export const initialAppState: AppState = {
  student: mockStudent,
  tasks: mockTasks,
  wallets: mockWallets,
  transactions: [],
}
