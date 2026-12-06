import type { WalletProvider } from './wallet'

export interface Transaction {
  id: string
  taskId: string
  amountCents: number
  destination: WalletProvider
  reference: string
  createdAt: string
}
