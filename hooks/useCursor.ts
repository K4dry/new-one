'use client'

import { useState, useEffect, useRef, useCallback } from 'react'

export type CursorVariant = 'default' | 'nav' | 'link' | 'project' | 'hidden'

interface CursorState {
  x:       number
  y:       number
  variant: CursorVariant
}

interface UseCursorReturn extends CursorState {
  setVariant: (v: CursorVariant) => void
}

const LERP = 0.12  // Cursor follow speed (lower = more lag = more luxurious)

/**
 * useCursor
 * Tracks mouse position with lerp smoothing.
 * Exposes variant state for hover interactions.
 * Automatically hides on touch devices.
 */
export function useCursor(): UseCursorReturn {
  const [state, setState] = useState<CursorState>({
    x: 0,
    y: 0,
    variant: 'hidden',
  })

  const mouse   = useRef({ x: 0, y: 0 })
  const current = useRef({ x: 0, y: 0 })
  const variant = useRef<CursorVariant>('hidden')
  const rafId   = useRef<number>(0)
  const active  = useRef(false)

  const setVariant = useCallback((v: CursorVariant) => {
    variant.current = v
    setState(prev => ({ ...prev, variant: v }))
  }, [])

  useEffect(() => {
    // Detect touch devices — no custom cursor needed
    const isTouch = window.matchMedia('(hover: none)').matches
    if (isTouch) return

    const onMove = (e: MouseEvent) => {
      mouse.current.x = e.clientX
      mouse.current.y = e.clientY
      if (!active.current) {
        active.current = true
        setVariant('default')
      }
    }

    const onLeave = () => setVariant('hidden')

    const tick = () => {
      current.current.x += (mouse.current.x - current.current.x) * LERP
      current.current.y += (mouse.current.y - current.current.y) * LERP

      setState(prev => ({
        ...prev,
        x: current.current.x,
        y: current.current.y,
      }))

      rafId.current = requestAnimationFrame(tick)
    }

    document.addEventListener('mousemove', onMove)
    document.addEventListener('mouseleave', onLeave)
    rafId.current = requestAnimationFrame(tick)

    return () => {
      document.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
      cancelAnimationFrame(rafId.current)
    }
  }, [setVariant])

  return { ...state, setVariant }
}
