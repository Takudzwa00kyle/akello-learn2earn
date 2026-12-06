import { useContext } from 'react'
import { AppContext } from '../context/AppContextStore'

export function useApp() {
  const context = useContext(AppContext)
  if (context === null) throw new Error('useApp must be used within AppProvider.')
  return context
}
