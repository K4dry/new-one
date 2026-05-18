'use client'

import { useCursor, CursorVariant } from '@/hooks/useCursor'

// Cursor visual specs per variant
const CURSOR_SPECS: Record<CursorVariant, {
  size:         string
  borderColor:  string
  borderWidth:  string
  label?:       string
}> = {
  default: {
    size:        '8px',
    borderColor: 'rgba(194, 183, 154, 0.7)',
    borderWidth: '0.5px',
  },
  nav: {
    size:        '32px',
    borderColor: 'rgba(194, 183, 154, 0.4)',
    borderWidth: '0.5px',
  },
  link: {
    size:        '48px',
    borderColor: 'rgba(154, 123, 82, 0.5)',
    borderWidth: '0.5px',
  },
  project: {
    size:        '64px',
    borderColor: 'rgba(154, 123, 82, 0.4)',
    borderWidth: '0.5px',
    label:       'View',
  },
  hidden: {
    size:        '0px',
    borderColor: 'transparent',
    borderWidth: '0',
  },
}

/**
 * Cursor
 * Custom cursor that replaces the default browser cursor.
 * Lerp-smoothed position, variant-based visual states.
 * Renders nothing on touch devices (useCursor returns hidden).
 *
 * Usage: Place once in the root layout. Variants are set via
 * the CursorContext or by attaching useCursor().setVariant to elements.
 */
export function Cursor() {
  const { x, y, variant } = useCursor()
  const specs = CURSOR_SPECS[variant]

  return (
    <div
      role="presentation"
      aria-hidden="true"
      style={{
        position:         'fixed',
        top:              0,
        left:             0,
        width:            specs.size,
        height:           specs.size,
        border:           `${specs.borderWidth} solid ${specs.borderColor}`,
        borderRadius:     '50%',
        pointerEvents:    'none',
        zIndex:           9999,
        transform:        `translate(${x}px, ${y}px) translate(-50%, -50%)`,
        transition:       [
          'width 600ms cubic-bezier(0.22,1,0.36,1)',
          'height 600ms cubic-bezier(0.22,1,0.36,1)',
          'border-color 400ms cubic-bezier(0.4,0,0.2,1)',
          'opacity 300ms ease',
        ].join(', '),
        willChange:       'transform',
        display:          'flex',
        alignItems:       'center',
        justifyContent:   'center',
      }}
    >
      {specs.label && variant === 'project' && (
        <span
          style={{
            fontFamily:     "'Inter', system-ui, sans-serif",
            fontWeight:     300,
            fontSize:       '0.52rem',
            letterSpacing:  '0.28em',
            textTransform:  'uppercase',
            color:          'rgba(194, 183, 154, 0.9)',
            opacity:        variant === 'project' ? 1 : 0,
            transition:     'opacity 300ms ease',
            whiteSpace:     'nowrap',
          }}
        >
          {specs.label}
        </span>
      )}
    </div>
  )
}

// Re-export for use by interactive elements
export type { CursorVariant }
