'use client'

import { ReactNode } from 'react'
import { CursorProvider } from '@/components/cursor/CursorContext'

/**
 * ClientProviders
 * Aggregates all client-side context providers.
 * Keeps layout.tsx a pure server component.
 */
export function ClientProviders({ children }: { children: ReactNode }) {
  return (
    <CursorProvider>
      {children}
    </CursorProvider>
  )
}
