'use client'

import { useState, useEffect } from 'react'
import { motion } from '../lib/tokens'

interface HeroSequenceState {
  axisVisible:       boolean
  eyebrowVisible:    boolean
  name1Revealed:     boolean
  name2Revealed:     boolean
  disciplineVisible: boolean
  bottomVisible:     boolean
  navVisible:        boolean
  scrollBarVisible:  boolean
}

const INITIAL: HeroSequenceState = {
  axisVisible:       false,
  eyebrowVisible:    false,
  name1Revealed:     false,
  name2Revealed:     false,
  disciplineVisible: false,
  bottomVisible:     false,
  navVisible:        false,
  scrollBarVisible:  false,
}

/**
 * useHeroSequence
 * Orchestrates the hero entrance animation timeline.
 * Each step fires at its defined delay from lib/tokens.
 * Respects prefers-reduced-motion.
 */
export function useHeroSequence(): HeroSequenceState {
  const [seq, setSeq] = useState<HeroSequenceState>(INITIAL)

  useEffect(() => {
    // Respect reduced motion preference — show everything immediately
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    if (prefersReduced) {
      setSeq({
        axisVisible:       true,
        eyebrowVisible:    true,
        name1Revealed:     true,
        name2Revealed:     true,
        disciplineVisible: true,
        bottomVisible:     true,
        navVisible:        true,
        scrollBarVisible:  true,
      })
      return
    }

    const s = motion.heroSequence
    const timers: ReturnType<typeof setTimeout>[] = []

    const step = (delay: number, key: keyof HeroSequenceState) => {
      timers.push(
        setTimeout(() => setSeq(prev => ({ ...prev, [key]: true })), delay)
      )
    }

    step(s.axis,       'axisVisible')
    step(s.eyebrow,    'eyebrowVisible')
    step(s.nameWord1,  'name1Revealed')
    step(s.nameWord2,  'name2Revealed')
    step(s.discipline, 'disciplineVisible')
    step(s.bottomBar,  'bottomVisible')
    step(s.nav,        'navVisible')
    step(s.scrollBar,  'scrollBarVisible')

    return () => timers.forEach(clearTimeout)
  }, [])

  return seq
}
