'use client'

/**
 * HeroDiscipline
 * The subtitle block beneath the name.
 * Uses a 1px vertical rule as structural separator (not decoration).
 * Location in small caps above, statement below.
 */
interface HeroDisciplineProps {
  visible:   boolean
  location:  string
  statement: string
}

export function HeroDiscipline({
  visible,
  location,
  statement,
}: HeroDisciplineProps) {
  return (
    <div
      style={{
        marginTop:  '32px',
        display:    'flex',
        alignItems: 'center',
        gap:        '20px',
        opacity:    visible ? 1 : 0,
        transform:  visible ? 'translateY(0)' : 'translateY(16px)',
        transition: visible
          ? 'opacity 700ms cubic-bezier(0.22,1,0.36,1), transform 700ms cubic-bezier(0.22,1,0.36,1)'
          : 'none',
      }}
    >
      {/* Structural vertical rule */}
      <div
        aria-hidden="true"
        style={{
          width:      '1px',
          height:     '40px',
          background: 'rgba(122,120,116,0.32)',
          flexShrink: 0,
        }}
      />

      <div>
        {/* Location — small caps, muted */}
        <span
          style={{
            display:       'block',
            fontFamily:    "'Inter', system-ui, sans-serif",
            fontWeight:    300,
            fontSize:      '0.68rem',
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            color:         '#c2b79a',
            marginBottom:  '4px',
          }}
        >
          {location}
        </span>

        {/* Statement — body prose */}
        <span
          style={{
            display:       'block',
            fontFamily:    "'Inter', system-ui, sans-serif",
            fontWeight:    300,
            fontSize:      '0.75rem',
            letterSpacing: '0.06em',
            color:         '#7a7874',
            lineHeight:    1.8,
          }}
        >
          {statement}
        </span>
      </div>
    </div>
  )
}
