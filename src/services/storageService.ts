import type { AppState } from '../types/app'
import { initialAppState } from '../data/mockAppState'

const STORAGE_KEY = 'akello-learn2earn-state'

function isTransaction(value: unknown): value is AppState['transactions'][number] {
  if (typeof value !== 'object' || value === null) return false
  const transaction = value as Record<string, unknown>
  return (
    typeof transaction.id === 'string' &&
    typeof transaction.taskId === 'string' &&
    typeof transaction.amountCents === 'number' &&
    Number.isInteger(transaction.amountCents) &&
    (transaction.destination === 'EcoCash' || transaction.destination === 'CAIMEX') &&
    typeof transaction.reference === 'string' &&
    typeof transaction.createdAt === 'string'
  )
}

function isAppState(value: unknown): value is AppState {
  if (typeof value !== 'object' || value === null) return false
  const state = value as Record<string, unknown>
  return (
    isStudent(state.student) &&
    Array.isArray(state.tasks) &&
    state.tasks.every(isTask) &&
    Array.isArray(state.wallets) &&
    state.wallets.every(isWallet) &&
    Array.isArray(state.transactions) &&
    state.transactions.every(isTransaction)
  )
}

function isStudent(value: unknown): boolean {
  if (typeof value !== 'object' || value === null) return false
  const student = value as Record<string, unknown>
  return (
    typeof student.id === 'string' &&
    typeof student.name === 'string' &&
    typeof student.email === 'string' &&
    (student.avatarUrl === undefined || typeof student.avatarUrl === 'string')
  )
}

function isTask(value: unknown): boolean {
  if (typeof value !== 'object' || value === null) return false
  const task = value as Record<string, unknown>
  return (
    typeof task.id === 'string' &&
    typeof task.title === 'string' &&
    typeof task.businessName === 'string' &&
    typeof task.description === 'string' &&
    typeof task.rewardCents === 'number' &&
    Number.isInteger(task.rewardCents) &&
    typeof task.durationMinutes === 'number' &&
    Number.isInteger(task.durationMinutes) &&
    (task.status === 'available' || task.status === 'completed')
  )
}

function isWallet(value: unknown): boolean {
  if (typeof value !== 'object' || value === null) return false
  const wallet = value as Record<string, unknown>
  return (
    typeof wallet.id === 'string' &&
    (wallet.provider === 'EcoCash' || wallet.provider === 'CAIMEX') &&
    typeof wallet.description === 'string' &&
    typeof wallet.balanceCents === 'number' &&
    Number.isInteger(wallet.balanceCents) &&
    wallet.balanceCents >= 0 &&
    (wallet.status === 'connected' || wallet.status === 'disconnected')
  )
}

function migrateLegacyState(value: unknown): AppState | null {
  if (typeof value !== 'object' || value === null) return null
  const legacy = value as Record<string, unknown>
  if (
    typeof legacy.ecoCashCents !== 'number' ||
    typeof legacy.caimexCents !== 'number' ||
    !Number.isInteger(legacy.ecoCashCents) ||
    legacy.ecoCashCents < 0 ||
    !Number.isInteger(legacy.caimexCents) ||
    legacy.caimexCents < 0 ||
    !Array.isArray(legacy.completedTaskIds) ||
    !Array.isArray(legacy.transactions) ||
    !legacy.completedTaskIds.every((id) => typeof id === 'string') ||
    !legacy.transactions.every(isTransaction)
  ) return null
  const ecoCashCents = legacy.ecoCashCents
  const caimexCents = legacy.caimexCents
  const completedTaskIds = legacy.completedTaskIds
  const transactions = legacy.transactions

  return {
    ...initialAppState,
    tasks: initialAppState.tasks.map((task) => ({
      ...task,
      status: completedTaskIds.includes(task.id) ? 'completed' : task.status,
    })),
    wallets: initialAppState.wallets.map((wallet) => ({
      ...wallet,
      balanceCents:
        wallet.provider === 'EcoCash'
          ? ecoCashCents
          : caimexCents,
    })),
    transactions,
  }
}

export function loadAppState(): { state: AppState; error: string | null } {
  try {
    const storedValue = window.localStorage.getItem(STORAGE_KEY)
    if (storedValue === null) return { state: initialAppState, error: null }

    const parsed: unknown = JSON.parse(storedValue)
    if (isAppState(parsed)) return { state: parsed, error: null }
    const migratedState = migrateLegacyState(parsed)
    if (migratedState) return { state: migratedState, error: null }

    return {
      state: initialAppState,
      error: 'Saved demo data was invalid and has been reset.',
    }
  } catch {
    return {
      state: initialAppState,
      error: 'Saved demo data could not be loaded and has been reset.',
    }
  }
}

export function saveAppState(state: AppState): string | null {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    return null
  } catch {
    return 'Your browser could not save the latest demo data.'
  }
}