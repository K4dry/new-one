'use client'

/**
 * HeroEyebrow
 * Discipline tag above the hero name.
 * The bronze rule line animates in independently (scaleX).
 * Text fades up on visibility trigger.
 */
interface HeroEyebrowProps {
  visible: boolean
  text:    string
}

export function HeroEyebrow({ visible, text }: HeroEyebrowProps) {
  return (
    <div
      style={{
        display:    'flex',
        alignItems: 'center',
        gap:        '16px',
        marginBottom: '28px',
        opacity:    visible ? 1 : 0,
        transform:  visible ? 'translateY(0)' : 'translateY(12px)',
        transition: visible
          ? 'opacity 600ms cubic-bezier(0.22,1,0.36,1), transform 600ms cubic-bezier(0.22,1,0.36,1)'
          : 'none',
      }}
    >
      {/* Bronze accent line */}
      <div
        aria-hidden="true"
        style={{
          width:           visible ? '32px' : '0px',
          height:          '0.5px',
          background:      '#9a7b52',
          transformOrigin: 'left center',
          transition:      visible
            ? 'width 700ms cubic-bezier(0.22,1,0.36,1)'
            : 'none',
          flexShrink:      0,
        }}
      />

      <span
        style={{
          fontFamily:    "'Inter', system-ui, sans-serif",
          fontWeight:    300,
          fontSize:      '0.59rem',
          letterSpacing: '0.38em',
          textTransform: 'uppercase',
          color:         '#9a7b52',
        }}
      >
        {text}
      </span>
    </div>
  )
}
