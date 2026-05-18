'use client'

import { useState, useCallback } from 'react'
import Link from 'next/link'
import { useScrollState } from '@/hooks/useScrollState'
import { useHeroSequence } from '@/hooks/useHeroSequence'
import { useCursorContext } from '@/components/cursor/CursorContext'

const NAV_LINKS = [
  { label: 'Works',      href: '#works'      },
  { label: 'Approach',   href: '#approach'   },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact',    href: '#contact'    },
] as const

/**
 * Navigation
 * Fixed nav that starts transparent and gains a blurred background on scroll.
 * Entrance is deferred to the hero sequence timeline (1550ms delay).
 * Mobile: burger button reveals full-screen Cormorant menu.
 */
export function Navigation() {
  const { navScrolled } = useScrollState()
  const { navVisible }  = useHeroSequence()
  const { setVariant }  = useCursorContext()
  const [menuOpen, setMenuOpen] = useState(false)

  const openMenu  = useCallback(() => {
    setMenuOpen(true)
    document.body.style.overflow = 'hidden'
  }, [])

  const closeMenu = useCallback(() => {
    setMenuOpen(false)
    document.body.style.overflow = ''
  }, [])

  return (
    <>
      {/* ── Main nav bar ── */}
      <nav
        role="navigation"
        aria-label="Main navigation"
        style={{
          position:     'fixed',
          top:          0,
          left:         0,
          right:        0,
          zIndex:       100,
          padding:      navScrolled ? '20px var(--page-pad)' : '28px var(--page-pad)',
          display:      'flex',
          justifyContent: 'space-between',
          alignItems:   'center',
          background:   navScrolled
            ? 'rgba(11,11,10,0.94)'
            : 'transparent',
          backdropFilter:       navScrolled ? 'blur(16px)' : 'none',
          WebkitBackdropFilter: navScrolled ? 'blur(16px)' : 'none',
          borderBottom: navScrolled
            ? '0.5px solid rgba(122,120,116,0.18)'
            : 'none',
          transition:   [
            'background 500ms cubic-bezier(0.4,0,0.2,1)',
            'padding 400ms cubic-bezier(0.4,0,0.2,1)',
            'border-color 500ms ease',
          ].join(', '),
          opacity:       navVisible ? 1 : 0,
          transform:     navVisible ? 'translateY(0)' : 'translateY(-8px)',
          transitionProperty: 'opacity, transform, background, padding, border-color',
          transitionDuration: navVisible
            ? '600ms, 600ms, 500ms, 400ms, 500ms'
            : '0ms, 0ms, 0ms, 0ms, 0ms',
          transitionTimingFunction: 'cubic-bezier(0.22,1,0.36,1)',
        }}
      >
        {/* Brand wordmark */}
        <Link
          href="/"
          aria-label="KADRY — Home"
          onMouseEnter={() => setVariant('nav')}
          onMouseLeave={() => setVariant('default')}
          style={{
            fontFamily:    "'Cormorant Garamond', Georgia, serif",
            fontWeight:    300,
            fontSize:      '1.15rem',
            letterSpacing: '0.28em',
            color:         'var(--k-white)',
            textDecoration:'none',
            transition:    'letter-spacing 400ms cubic-bezier(0.4,0,0.2,1)',
          }}
          onFocus={(e) => { e.currentTarget.style.letterSpacing = '0.36em' }}
          onBlur={(e)  => { e.currentTarget.style.letterSpacing = '0.28em' }}
        >
          KADRY
        </Link>

        {/* Desktop links */}
        <ul
          role="list"
          aria-label="Site sections"
          style={{
            display:    'flex',
            alignItems: 'center',
            gap:        '36px',
            listStyle:  'none',
            margin:     0,
            padding:    0,
          }}
          className="hidden sm:flex"
        >
          {NAV_LINKS.map(({ label, href }) => (
            <li key={href}>
              <a
                href={href}
                className="nav-link"
                onMouseEnter={() => setVariant('nav')}
                onMouseLeave={() => setVariant('default')}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile burger */}
        <button
          aria-label="Open navigation menu"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={openMenu}
          onMouseEnter={() => setVariant('nav')}
          onMouseLeave={() => setVariant('default')}
          className="flex sm:hidden"
          style={{
            flexDirection: 'column',
            gap:           '5px',
            background:    'none',
            border:        'none',
            cursor:        'none',
            padding:       '4px',
          }}
        >
          <span style={{
            display: 'block', width: '24px', height: '0.5px',
            background: 'var(--k-concrete)',
            transition: 'background 300ms ease',
          }} />
          <span style={{
            display: 'block', width: '24px', height: '0.5px',
            background: 'var(--k-concrete)',
            transition: 'background 300ms ease',
          }} />
        </button>
      </nav>

      {/* ── Mobile fullscreen menu ── */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-label="Navigation menu"
        aria-modal="true"
        aria-hidden={!menuOpen}
        style={{
          position:       'fixed',
          inset:          0,
          background:     'var(--k-black)',
          zIndex:         200,
          display:        'flex',
          flexDirection:  'column',
          alignItems:     'center',
          justifyContent: 'center',
          gap:            '8px',
          opacity:        menuOpen ? 1 : 0,
          pointerEvents:  menuOpen ? 'auto' : 'none',
          transition:     'opacity 500ms cubic-bezier(0.22,1,0.36,1)',
        }}
      >
        <button
          aria-label="Close navigation menu"
          onClick={closeMenu}
          style={{
            position:      'absolute',
            top:           '28px',
            right:         '28px',
            background:    'none',
            border:        'none',
            cursor:        'none',
            fontFamily:    "'Inter', system-ui, sans-serif",
            fontWeight:    300,
            fontSize:      '0.6rem',
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            color:         'var(--k-concrete)',
            transition:    'color 300ms ease',
          }}
        >
          Close
        </button>

        {NAV_LINKS.map(({ label, href }, i) => (
          <div key={href} style={{ textAlign: 'center' }}>
            <a
              href={href}
              onClick={closeMenu}
              style={{
                fontFamily:    "'Cormorant Garamond', Georgia, serif",
                fontWeight:    300,
                fontSize:      'clamp(2rem, 8vw, 3.5rem)',
                letterSpacing: '0.08em',
                color:         'var(--k-concrete)',
                textDecoration:'none',
                transition:    'color 350ms cubic-bezier(0.4,0,0.2,1)',
                lineHeight:    1.3,
                display:       'block',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--k-white)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'var(--k-concrete)'
              }}
            >
              {label}
            </a>
            {i < NAV_LINKS.length - 1 && (
              <div style={{
                width:      '24px',
                height:     '0.5px',
                background: 'rgba(122,120,116,0.32)',
                margin:     '8px auto',
              }} />
            )}
          </div>
        ))}
      </div>
    </>
  )
}
