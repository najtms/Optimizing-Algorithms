import { createContext, useContext, useState, useCallback } from 'react'
import type { ReactNode } from 'react'

interface ProfModeCtx {
  profMode: boolean
  toggle: () => void
}

const ProfModeContext = createContext<ProfModeCtx>({ profMode: false, toggle: () => {} })

export function ProfModeProvider({ children }: { children: ReactNode }) {
  const [profMode, setProfMode] = useState(() => {
    try { return localStorage.getItem('optilearn_profmode') === 'true' } catch { return false }
  })

  const toggle = useCallback(() => {
    setProfMode(prev => {
      const next = !prev
      try { localStorage.setItem('optilearn_profmode', String(next)) } catch {}
      return next
    })
  }, [])

  return <ProfModeContext.Provider value={{ profMode, toggle }}>{children}</ProfModeContext.Provider>
}

export const useProfMode = () => useContext(ProfModeContext)
