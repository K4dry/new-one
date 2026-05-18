'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { motion } from '../lib/tokens'

interface ScrollState {
  scrollY:      number
  scrollPct:    number   // 0–100
  navScrolled:  boolean  // past threshold
  direction:    'up' | 'down' | 'idle'
}

/**
 * useScrollState
 * Tracks scroll position, direction, and derived nav state.
 * Uses passive event listener + RAF for optimal performance.
 */
export function useScrollState(): ScrollState {
  const [state, setState] = useState<ScrollState>({
    scrollY:     0,
    scrollPct:   0,
    navScrolled: false,
    direction:   'idle',
  })

  const lastScrollY  = useRef(0)
  const ticking      = useRef(false)

  const update = useCallback(() => {
    const sy       = window.scrollY
    const docH     = document.documentElement.scrollHeight - window.innerHeight
    const pct      = docH > 0 ? (sy / docH) * 100 : 0
    const dir      = sy > lastScrollY.current ? 'down' : sy < lastScrollY.current ? 'up' : 'idle'

    setState({
      scrollY:     sy,
      scrollPct:   pct,
      navScrolled: sy > motion.scroll.navThreshold,
      direction:   dir,
    })

    lastScrollY.current = sy
    ticking.current     = false
  }, [])

  useEffect(() => {
    const onScroll = () => {
      if (!ticking.current) {
        requestAnimationFrame(update)
        ticking.current = true
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [update])

  return state
}
