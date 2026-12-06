import { WalletCards } from 'lucide-react'
import { formatUsd } from '../../utils/currency'
import type { Wallet } from '../../types/wallet'
import { Badge } from '../ui'
import { Card } from '../ui'

interface WalletCardProps {
  wallet: Wallet
  tone: 'green' | 'lime'
}

function WalletCard({ wallet, tone }: WalletCardProps) {
  const isCashWallet = wallet.provider === 'EcoCash'
  const isConnected = wallet.status === 'connected'
  return (
    <Card as="article" className={`wallet-card wallet-${tone}`}>
      <div className="wallet-card-top">
        <span className="wallet-brand-icon"><WalletCards size={19} /></span>
        <Badge variant={isConnected ? 'success' : 'neutral'} className="connected-badge"><i /> {isConnected ? 'Connected' : 'Not connected'}{isCashWallet ? '' : ' · Demo'}</Badge>
      </div>
      <div className="wallet-name">{wallet.provider}</div>
      <div className="wallet-description">{isCashWallet ? wallet.description : `${wallet.description} · token rewards, not cash`}</div>
      <div className="wallet-card-bottom">
        <strong>{formatUsd(wallet.balanceCents)} <span>{isCashWallet ? 'USD CASH' : 'DEMO TOKENS'}</span></strong>
      </div>
    </Card>
  )
}

export default WalletCard