import type { Student } from './student'
import type { Task } from './task'
import type { Transaction } from './transaction'
import type { Wallet } from './wallet'

export type { Transaction } from './transaction'

export interface AppState {
  student: Student
  tasks: Task[]
  wallets: Wallet[]
  transactions: Transaction[]
}

export interface CompletionResult {
  state: AppState
  transaction: Transaction
}
