'use client'

import {
  createContext,
  useContext,
  useCallback,
  useState,
  ReactNode,
} from 'react'
import { CursorVariant } from '@/hooks/useCursor'

interface CursorContextValue {
  variant:    CursorVariant
  setVariant: (v: CursorVariant) => void
}

const CursorContext = createContext<CursorContextValue>({
  variant:    'default',
  setVariant: () => {},
})

/**
 * CursorProvider
 * Wraps the app and provides cursor variant state to all children.
 * Components use useCursorContext() to set cursor on hover.
 */
export function CursorProvider({ children }: { children: ReactNode }) {
  const [variant, setVariantState] = useState<CursorVariant>('hidden')

  const setVariant = useCallback((v: CursorVariant) => {
    setVariantState(v)
  }, [])

  return (
    <CursorContext.Provider value={{ variant, setVariant }}>
      {children}
    </CursorContext.Provider>
  )
}

export function useCursorContext() {
  return useContext(CursorContext)
}
