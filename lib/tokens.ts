/**
 * KADRY — Design Token System
 * Single source of truth for all visual decisions.
 * Consumed by Tailwind config and CSS custom properties.
 */

// ─── COLOR TOKENS ────────────────────────────────────────────────────────────

export const colors = {
  black:     '#0b0b0a',   // Primary background — matte, not pure black
  black2:    '#111110',   // Elevated surface — section backgrounds
  white:     '#f4f2ee',   // Primary text on dark — warm, not clinical
  warm:      '#ede9e1',   // Secondary warm white
  concrete:  '#7a7874',   // Mid-tone — captions, metadata, inactive
  sand:      '#c2b79a',   // Secondary accent — subtle warmth
  bronze:    '#9a7b52',   // Primary accent — lines, highlights, cues
  bronzeDeep:'#7d6240',   // Deeper bronze for hover states

  // Semantic aliases
  bg:        '#0b0b0a',
  text:      '#f4f2ee',
  muted:     '#7a7874',
  accent:    '#9a7b52',

  // Rule / border opacities (as rgba strings)
  rule:      'rgba(122, 120, 116, 0.18)',
  ruleStrong:'rgba(122, 120, 116, 0.32)',
} as const;

// ─── TYPOGRAPHY TOKENS ────────────────────────────────────────────────────────

export const typography = {
  fonts: {
    serif: "'Cormorant Garamond', Georgia, serif",
    sans:  "'Inter', system-ui, sans-serif",
  },
  weights: {
    light:  '300',
    regular:'400',
  },
  // Hero name — fluid scale
  heroName: {
    fontSize:      'clamp(4.5rem, 9.5vw, 9rem)',
    fontWeight:    300,
    letterSpacing: '0.04em',
    lineHeight:    0.95,
  },
  // Section headings
  heading: {
    fontSize:      'clamp(2.8rem, 5vw, 5.5rem)',
    fontWeight:    300,
    letterSpacing: '0.04em',
    lineHeight:    1.05,
  },
  // Eyebrow / label
  eyebrow: {
    fontSize:      '0.59rem',
    fontWeight:    300,
    letterSpacing: '0.38em',
    textTransform: 'uppercase' as const,
  },
  // Body prose
  body: {
    fontSize:      '0.9375rem',
    fontWeight:    300,
    letterSpacing: '0.02em',
    lineHeight:    1.9,
  },
  // Caption / metadata
  caption: {
    fontSize:      '0.6rem',
    fontWeight:    300,
    letterSpacing: '0.28em',
    textTransform: 'uppercase' as const,
  },
} as const;

// ─── SPACING TOKENS ───────────────────────────────────────────────────────────

export const spacing = {
  micro:   '8px',    // Component-internal
  small:   '16px',   // Related elements
  medium:  '32px',   // Card padding
  large:   '64px',   // Section internal
  xl:      '120px',  // Between major sections
  hero:    '200px',  // Cinematic moments only

  // Page margins
  pagePad: {
    desktop: '56px',
    tablet:  '36px',
    mobile:  '24px',
  },
} as const;

// ─── MOTION TOKENS ────────────────────────────────────────────────────────────

export const motion = {
  // Easing curves
  easing: {
    enter:  'cubic-bezier(0.22, 1, 0.36, 1)',      // Soft landing
    exit:   'cubic-bezier(0.55, 0, 1, 0.45)',       // Clean departure
    hover:  'cubic-bezier(0.4, 0, 0.2, 1)',         // Responsive micro
    cinematic: 'cubic-bezier(0.76, 0, 0.24, 1)',    // Page transitions
  },

  // Duration scale (ms)
  duration: {
    instant:  150,
    fast:     300,
    moderate: 500,
    slow:     700,
    cinematic:900,
    image:    800,  // Image reveal — linear opacity only
  },

  // Entrance animation sequence delays (ms from page load)
  heroSequence: {
    axis:       0,
    eyebrow:    300,
    nameWord1:  600,
    nameWord2:  800,
    discipline: 1100,
    bottomBar:  1350,
    nav:        1550,
    scrollBar:  2200,
  },

  // Scroll config
  scroll: {
    navThreshold: 80,   // px before nav gains background
    lenisLerp:    0.08, // Smooth scroll inertia (lower = more cinematic)
    parallaxDepth: 0.85, // Image scroll speed multiplier
  },
} as const;

// ─── LAYOUT TOKENS ────────────────────────────────────────────────────────────

export const layout = {
  grid: {
    columns: 12,
    // Hero content sits in columns 2–11 (left-weighted, off-center)
    heroContentStart: 2,
    heroContentEnd:   11,
    // Axis line at column 1 boundary = 1/12 vw
    axisPosition: '8.33%',
  },
  // Hero content anchored to lower 40% of viewport
  heroPaddingTop: '52vh',
  heroBottomBarHeight: '72px',
} as const;

// ─── BREAKPOINTS ──────────────────────────────────────────────────────────────

export const breakpoints = {
  mobile:  600,
  tablet:  900,
  desktop: 1200,
  wide:    1440,
} as const;
