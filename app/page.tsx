import { Navigation }          from '@/components/nav/Navigation'
import { HeroSection }         from '@/components/hero/HeroSection'
import { PhilosophyStatement } from '@/components/ui/PhilosophyStatement'
import { ScrollProgress }      from '@/components/ui/ScrollProgress'
import { ClientProviders }     from '@/components/ui/ClientProviders'

/**
 * HomePage
 * Composes the full page from modular components.
 * ClientProviders wraps everything that needs client context.
 */
export default function HomePage() {
  return (
    <ClientProviders>
      {/* Global UI — fixed position, always mounted */}
      <ScrollProgress />
      <Navigation />

      {/* Page sections */}
      <main id="main-content">
        <HeroSection />
        <PhilosophyStatement />

        {/* Placeholder sections — extend with Works, Experience, Contact */}
        <section
          id="works"
          aria-label="Selected works"
          style={{
            minHeight:   '100vh',
            background:  '#0b0b0a',
            display:     'flex',
            alignItems:  'center',
            justifyContent: 'center',
            borderTop:   '0.5px solid rgba(122,120,116,0.18)',
          }}
        >
          <div style={{
            fontFamily:    "'Cormorant Garamond', Georgia, serif",
            fontWeight:    300,
            fontStyle:     'italic',
            fontSize:      'clamp(1.2rem, 2vw, 1.8rem)',
            color:         'rgba(122,120,116,0.4)',
            letterSpacing: '0.04em',
          }}>
            Selected Works — forthcoming
          </div>
        </section>

        <section
          id="experience"
          aria-label="Experience"
          style={{
            minHeight:   '60vh',
            background:  '#111110',
            display:     'flex',
            alignItems:  'center',
            justifyContent: 'center',
            borderTop:   '0.5px solid rgba(122,120,116,0.18)',
          }}
        >
          <div style={{
            fontFamily:    "'Cormorant Garamond', Georgia, serif",
            fontWeight:    300,
            fontStyle:     'italic',
            fontSize:      'clamp(1.2rem, 2vw, 1.8rem)',
            color:         'rgba(122,120,116,0.4)',
            letterSpacing: '0.04em',
          }}>
            Experience — forthcoming
          </div>
        </section>

        <section
          id="contact"
          aria-label="Contact"
          style={{
            minHeight:   '60vh',
            background:  '#0b0b0a',
            display:     'flex',
            alignItems:  'center',
            justifyContent: 'center',
            borderTop:   '0.5px solid rgba(122,120,116,0.18)',
          }}
        >
          <div style={{
            fontFamily:    "'Cormorant Garamond', Georgia, serif",
            fontWeight:    300,
            fontStyle:     'italic',
            fontSize:      'clamp(1.2rem, 2vw, 1.8rem)',
            color:         'rgba(122,120,116,0.4)',
            letterSpacing: '0.04em',
          }}>
            Contact — forthcoming
          </div>
        </section>
      </main>
    </ClientProviders>
  )
}
