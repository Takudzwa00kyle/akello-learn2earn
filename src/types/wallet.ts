export type WalletProvider = 'EcoCash' | 'CAIMEX'
export type WalletStatus = 'connected' | 'disconnected'

export interface Wallet {
  id: string
  provider: WalletProvider
  description: string
  balanceCents: number
  status: WalletStatus
}