'use client'

import { useInView } from '@/hooks/useInView'

/**
 * PhilosophyStatement
 * The editorial statement that follows the hero.
 * Single sentence in Cormorant italic — assembles on scroll entry.
 * Demonstrates the useInView hook and scroll-triggered animation pattern.
 */
export function PhilosophyStatement() {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.25 })

  return (
    <section
      id="approach"
      aria-label="Design philosophy"
      style={{
        minHeight:   '100vh',
        background:  '#111110',
        display:     'flex',
        alignItems:  'center',
        justifyContent: 'flex-start',
        paddingLeft: 'var(--page-pad)',
        paddingRight:'var(--page-pad)',
        borderTop:   '0.5px solid rgba(122,120,116,0.18)',
        position:    'relative',
      }}
    >
      <div
        ref={ref}
        style={{
          maxWidth:   '640px',
          paddingLeft:'8.33%',
          opacity:    inView ? 1 : 0,
          transform:  inView ? 'translateY(0)' : 'translateY(24px)',
          transition: inView
            ? 'opacity 900ms cubic-bezier(0.22,1,0.36,1), transform 900ms cubic-bezier(0.22,1,0.36,1)'
            : 'none',
        }}
      >
        {/* Eyebrow */}
        <div
          style={{
            fontFamily:    "'Inter', system-ui, sans-serif",
            fontWeight:    300,
            fontSize:      '0.59rem',
            letterSpacing: '0.38em',
            textTransform: 'uppercase',
            color:         '#9a7b52',
            marginBottom:  '28px',
            display:       'flex',
            alignItems:    'center',
            gap:           '16px',
          }}
        >
          <span style={{
            display:    'block',
            width:      inView ? '24px' : '0',
            height:     '0.5px',
            background: '#9a7b52',
            transition: inView ? 'width 700ms 200ms cubic-bezier(0.22,1,0.36,1)' : 'none',
            flexShrink: 0,
          }} />
          Design Philosophy
        </div>

        {/* Statement */}
        <p
          style={{
            fontFamily:    "'Cormorant Garamond', Georgia, serif",
            fontWeight:    300,
            fontStyle:     'italic',
            fontSize:      'clamp(1.6rem, 3.2vw, 2.6rem)',
            letterSpacing: '0.03em',
            color:         '#ede9e1',
            lineHeight:    1.35,
            margin:        0,
          }}
        >
          Architecture beyond rendering —<br />
          the intelligence that gives form its weight.
        </p>

        {/* Attribute */}
        <p
          style={{
            marginTop:     '28px',
            fontFamily:    "'Inter', system-ui, sans-serif",
            fontWeight:    300,
            fontSize:      '0.6rem',
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            color:         '#7a7874',
          }}
        >
          Spatial Thinking · Selected Works Below
        </p>
      </div>
    </section>
  )
}
