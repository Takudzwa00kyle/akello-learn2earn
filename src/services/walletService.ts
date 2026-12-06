import type { AppState, CompletionResult } from '../types/app'
import type { Wallet, WalletProvider } from '../types/wallet'

export const EXCEL_TASK_ID = 'excel-data-entry'

export function getTotalBalanceCents(state: AppState): number {
  return state.wallets.reduce((total, wallet) => total + wallet.balanceCents, 0)
}

export function getWalletBalanceCents(state: AppState, provider: WalletProvider): number {
  return getWallet(state, provider).balanceCents
}

export function getWallet(state: AppState, provider: WalletProvider): Wallet {
  const wallet = state.wallets.find((candidate) => candidate.provider === provider)
  if (!wallet) throw new Error(`The ${provider} wallet could not be found.`)
  return wallet
}

export function isTaskCompleted(state: AppState, taskId: string): boolean {
  return state.tasks.some((task) => task.id === taskId && task.status === 'completed')
}

export function completeExcelTask(state: AppState): CompletionResult {
  const task = state.tasks.find((candidate) => candidate.id === EXCEL_TASK_ID)
  if (!task) throw new Error('The Excel task could not be found.')
  if (task.status === 'completed') {
    throw new Error('This task has already been paid.')
  }
  const ecoCash = state.wallets.find((wallet) => wallet.provider === 'EcoCash')
  if (!ecoCash) throw new Error('An EcoCash wallet is required to receive this reward.')

  const transaction = {
    id: 'AKL-EC-004821',
    taskId: EXCEL_TASK_ID,
    amountCents: task.rewardCents,
    destination: 'EcoCash' as const,
    reference: 'AKL-EC-004821',
    createdAt: new Date().toISOString(),
  }

  return {
    state: {
      ...state,
      tasks: state.tasks.map((candidate) =>
        candidate.id === EXCEL_TASK_ID ? { ...candidate, status: 'completed' } : candidate,
      ),
      wallets: state.wallets.map((wallet) =>
        wallet.provider === 'EcoCash'
          ? { ...wallet, balanceCents: wallet.balanceCents + task.rewardCents }
          : wallet,
      ),
      transactions: [transaction, ...state.transactions],
    },
    transaction,
  }
}