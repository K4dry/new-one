import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // ── Colors ──────────────────────────────────────────────────
      colors: {
        k: {
          black:    '#0b0b0a',
          black2:   '#111110',
          white:    '#f4f2ee',
          warm:     '#ede9e1',
          concrete: '#7a7874',
          sand:     '#c2b79a',
          bronze:   '#9a7b52',
          'bronze-deep': '#7d6240',
        },
      },

      // ── Typography ──────────────────────────────────────────────
      fontFamily: {
        serif: ["'Cormorant Garamond'", 'Georgia', 'serif'],
        sans:  ["'Inter'", 'system-ui', 'sans-serif'],
      },
      fontWeight: {
        light: '300',
      },
      fontSize: {
        'hero':     ['clamp(4.5rem, 9.5vw, 9rem)', { lineHeight: '0.95', letterSpacing: '0.04em' }],
        'heading':  ['clamp(2.8rem, 5vw, 5.5rem)',  { lineHeight: '1.05', letterSpacing: '0.04em' }],
        'eyebrow':  ['0.59rem',   { lineHeight: '1',    letterSpacing: '0.38em' }],
        'caption':  ['0.6rem',    { lineHeight: '1.5',  letterSpacing: '0.28em' }],
        'nav-link': ['0.6rem',    { lineHeight: '1',    letterSpacing: '0.3em'  }],
        'body-sm':  ['0.875rem',  { lineHeight: '1.9',  letterSpacing: '0.02em' }],
      },
      letterSpacing: {
        'widest-2':  '0.28em',
        'widest-3':  '0.36em',
        'widest-4':  '0.38em',
      },

      // ── Spacing ─────────────────────────────────────────────────
      spacing: {
        '18':  '4.5rem',
        '22':  '5.5rem',
        '26':  '6.5rem',
        '30':  '7.5rem',
        '34':  '8.5rem',
        '120': '30rem',  // xl section gap
        '200': '50rem',  // cinematic hero gap
      },

      // ── Animation ───────────────────────────────────────────────
      transitionTimingFunction: {
        'enter':    'cubic-bezier(0.22, 1, 0.36, 1)',
        'exit':     'cubic-bezier(0.55, 0, 1, 0.45)',
        'hover':    'cubic-bezier(0.4, 0, 0.2, 1)',
        'cinematic':'cubic-bezier(0.76, 0, 0.24, 1)',
      },
      transitionDuration: {
        '350': '350ms',
        '600': '600ms',
        '700': '700ms',
        '800': '800ms',
        '900': '900ms',
      },
      keyframes: {
        'slide-up': {
          '0%':   { transform: 'translateY(110%)', opacity: '0' },
          '100%': { transform: 'translateY(0)',    opacity: '1' },
        },
        'fade-up': {
          '0%':   { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)',     opacity: '1' },
        },
        'fade-in': {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'scale-x': {
          '0%':   { transform: 'scaleX(0)' },
          '100%': { transform: 'scaleX(1)' },
        },
        'scale-y': {
          '0%':   { transform: 'scaleY(0)' },
          '100%': { transform: 'scaleY(1)' },
        },
        'scroll-pulse': {
          '0%':   { top: '-100%' },
          '50%':  { top: '100%'  },
          '100%': { top: '100%'  },
        },
      },
      animation: {
        'slide-up':     'slide-up 900ms cubic-bezier(0.22, 1, 0.36, 1) both',
        'fade-up':      'fade-up 700ms cubic-bezier(0.22, 1, 0.36, 1) both',
        'fade-in':      'fade-in 600ms cubic-bezier(0.22, 1, 0.36, 1) both',
        'scale-x':      'scale-x 700ms cubic-bezier(0.22, 1, 0.36, 1) both',
        'scale-y':      'scale-y 1200ms cubic-bezier(0.22, 1, 0.36, 1) both',
        'scroll-pulse': 'scroll-pulse 2.2s ease-in-out infinite',
      },

      // ── Border ──────────────────────────────────────────────────
      borderColor: {
        rule:        'rgba(122, 120, 116, 0.18)',
        'rule-strong': 'rgba(122, 120, 116, 0.32)',
      },
      borderWidth: {
        '0.5': '0.5px',
      },

      // ── Backdrop ────────────────────────────────────────────────
      backdropBlur: {
        nav: '16px',
      },
    },
  },
  plugins: [],
}

export default config
