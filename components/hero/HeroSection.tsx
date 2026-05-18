'use client'

import { useHeroSequence } from '@/hooks/useHeroSequence'
import { HeroAxis }        from './HeroAxis'
import { HeroEyebrow }     from './HeroEyebrow'
import { HeroName }        from './HeroName'
import { HeroDiscipline }  from './HeroDiscipline'
import { HeroBottomBar }   from './HeroBottomBar'

/**
 * HeroSection
 * The composed hero — black, typography-only, cinematic.
 * Orchestrates all sub-components via useHeroSequence timing.
 *
 * Content grid:
 *   - 12-column base
 *   - Content in columns 2–11 (left-weighted off-center)
 *   - Axis line at column 1 boundary (8.33% from left)
 *   - Text anchored to lower 40% via paddingTop: 52vh
 */
export function HeroSection() {
  const seq = useHeroSequence()

  return (
    <section
      id="hero"
      aria-label="Mohamed Kadry — Introduction"
      style={{
        position:    'relative',
        minHeight:   '100vh',
        display:     'grid',
        gridTemplateRows: '1fr auto',
        background:  '#0b0b0a',
        overflow:    'hidden',
      }}
    >
      {/* ── Atmospheric overlays ── */}
      <div className="grain-overlay" aria-hidden="true" />
      <div className="vignette"      aria-hidden="true" />

      {/* ── Structural axis ── */}
      <HeroAxis visible={seq.axisVisible} />

      {/* ── Main content ── */}
      <div
        style={{
          position:      'relative',
          zIndex:        3,
          paddingLeft:   'var(--page-pad)',
          paddingRight:  'var(--page-pad)',
          paddingTop:    '52vh',
          paddingBottom: '80px',
          display:       'flex',
          flexDirection: 'column',
          justifyContent:'flex-end',
        }}
      >
        <HeroEyebrow
          visible={seq.eyebrowVisible}
          text="Spatial & Technical Architectural Designer"
        />

        <HeroName
          firstName="Mohamed"
          lastName="Kadry"
          word1Revealed={seq.name1Revealed}
          word2Revealed={seq.name2Revealed}
        />

        <HeroDiscipline
          visible={seq.disciplineVisible}
          location="Architecture · Cairo, Egypt"
          statement={
            'Spatial thinking as architectural language.\n' +
            'Structure, atmosphere, and visual clarity.'
          }
        />
      </div>

      {/* ── Bottom metadata bar ── */}
      <HeroBottomBar
        visible={seq.bottomVisible}
        location="Cairo · Egypt · MENA Region"
        year="2025"
      />
    </section>
  )
}
