'use client'

/**
 * HeroBottomBar
 * The footer of the hero section — location metadata, scroll cue, year.
 * Separated from hero content by a 0.5px rule.
 * The scroll cue uses a CSS animation (pulse line) not JS.
 */
interface HeroBottomBarProps {
  visible:  boolean
  location: string
  year:     string
}

export function HeroBottomBar({ visible, location, year }: HeroBottomBarProps) {
  return (
    <div
      style={{
        position:       'relative',
        zIndex:         3,
        padding:        '24px var(--page-pad)',
        display:        'flex',
        justifyContent: 'space-between',
        alignItems:     'flex-end',
        borderTop:      '0.5px solid rgba(122,120,116,0.18)',
        opacity:        visible ? 1 : 0,
        transition:     visible
          ? 'opacity 600ms cubic-bezier(0.22,1,0.36,1)'
          : 'none',
      }}
    >
      {/* Location */}
      <span
        style={{
          fontFamily:    "'Inter', system-ui, sans-serif",
          fontWeight:    300,
          fontSize:      '0.59rem',
          letterSpacing: '0.28em',
          textTransform: 'uppercase',
          color:         '#7a7874',
        }}
      >
        {location}
      </span>

      {/* Scroll cue — vertical label + animated line */}
      <div
        aria-hidden="true"
        role="presentation"
        style={{
          display:       'flex',
          flexDirection: 'column',
          alignItems:    'center',
          gap:           '8px',
        }}
      >
        <span
          style={{
            fontFamily:    "'Inter', system-ui, sans-serif",
            fontWeight:    300,
            fontSize:      '0.52rem',
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            color:         '#7a7874',
            writingMode:   'vertical-rl',
            transform:     'rotate(180deg)',
          }}
        >
          Scroll
        </span>
        <div className="scroll-line" />
      </div>

      {/* Year */}
      <span
        style={{
          fontFamily:    "'Cormorant Garamond', Georgia, serif",
          fontWeight:    300,
          fontSize:      '0.75rem',
          letterSpacing: '0.18em',
          color:         'rgba(122,120,116,0.32)',
        }}
      >
        {year}
      </span>
    </div>
  )
}
