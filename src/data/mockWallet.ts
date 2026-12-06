import type { Wallet } from '../types/wallet'

export const mockWallets: Wallet[] = [
  {
    id: 'wallet-ecocash',
    provider: 'EcoCash',
    description: 'Mobile money',
    balanceCents: 250,
    status: 'connected',
  },
  {
    id: 'wallet-caimex',
    provider: 'CAIMEX',
    description: 'Student wallet',
    balanceCents: 100,
    status: 'connected',
  },
]