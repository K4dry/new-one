'use client'

/**
 * HeroAxis
 * The structural spine of the hero — a 0.5px vertical line
 * at 1/12 viewport width that draws down from the top on load.
 * Pure CSS animation, no JS needed once visibility prop is set.
 */
interface HeroAxisProps {
  visible: boolean
}

export function HeroAxis({ visible }: HeroAxisProps) {
  return (
    <div
      role="presentation"
      aria-hidden="true"
      style={{
        position:        'absolute',
        top:             0,
        bottom:          0,
        left:            '8.33%',
        width:           '0.5px',
        background:      'rgba(122,120,116,0.18)',
        zIndex:          2,
        transformOrigin: 'top center',
        transform:       visible ? 'scaleY(1)' : 'scaleY(0)',
        transition:      visible
          ? 'transform 1200ms cubic-bezier(0.22,1,0.36,1)'
          : 'none',
      }}
    />
  )
}
