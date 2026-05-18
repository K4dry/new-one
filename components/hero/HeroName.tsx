'use client'

/**
 * HeroName
 * The primary typographic statement of the hero.
 * Each word is clipped and revealed with translateY(110% → 0).
 * This is NOT a fade — it's a physical emergence from below.
 *
 * Words are rendered as separate lines to allow independent timing.
 */
interface HeroNameProps {
  firstName: string
  lastName:  string
  word1Revealed: boolean
  word2Revealed: boolean
}

const WORD_STYLE: React.CSSProperties = {
  display:       'block',
  fontFamily:    "'Cormorant Garamond', Georgia, serif",
  fontWeight:    300,
  fontSize:      'clamp(4.5rem, 9.5vw, 9rem)',
  letterSpacing: '0.04em',
  color:         '#f4f2ee',
  lineHeight:    0.95,
  willChange:    'transform',
}

export function HeroName({
  firstName,
  lastName,
  word1Revealed,
  word2Revealed,
}: HeroNameProps) {
  return (
    <h1
      aria-label={`${firstName} ${lastName}`}
      style={{ margin: 0 }}
    >
      {/* First name */}
      <span
        className="name-clip"
        aria-hidden="true"  // full label on <h1>
      >
        <span
          style={{
            ...WORD_STYLE,
            transform:  word1Revealed ? 'translateY(0)' : 'translateY(110%)',
            transition: word1Revealed
              ? 'transform 900ms cubic-bezier(0.22,1,0.36,1)'
              : 'none',
          }}
        >
          {firstName}
        </span>
      </span>

      {/* Last name */}
      <span
        className="name-clip"
        aria-hidden="true"
      >
        <span
          style={{
            ...WORD_STYLE,
            transform:  word2Revealed ? 'translateY(0)' : 'translateY(110%)',
            transition: word2Revealed
              ? 'transform 900ms cubic-bezier(0.22,1,0.36,1)'
              : 'none',
          }}
        >
          {lastName}
        </span>
      </span>
    </h1>
  )
}
