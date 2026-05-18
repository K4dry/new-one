'use client'

import { useScrollState } from '@/hooks/useScrollState'

/**
 * ScrollProgress
 * Single 0.5px vertical line on the right edge of the viewport.
 * Bronze fill draws downward as user scrolls.
 * Appears after the hero entrance sequence completes.
 */
export function ScrollProgress() {
  const { scrollPct, navScrolled } = useScrollState()

  return (
    <div
      role="presentation"
      aria-hidden="true"
      style={{
        position:   'fixed',
        top:        0,
        right:      0,
        width:      '0.5px',
        height:     '100vh',
        zIndex:     50,
        background: 'rgba(122,120,116,0.18)',
        opacity:    navScrolled ? 1 : 0,
        transition: 'opacity 600ms cubic-bezier(0.22,1,0.36,1)',
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          width:      '100%',
          height:     `${scrollPct.toFixed(1)}%`,
          background: '#9a7b52',
          transition: 'height 0.1s linear',
        }}
      />
    </div>
  )
}
