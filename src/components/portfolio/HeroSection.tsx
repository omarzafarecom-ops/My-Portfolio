import Image from 'next/image'
import { urlFor } from '@/lib/sanity'

export default function HeroSection({ data, settings }: { data: any, settings: any }) {
  const name = settings?.name || data?.headline || 'Omar Zafar'
  const title = settings?.tagline || data?.subheadline || 'E-Commerce Operations Manager'
  const shortBio = settings?.shortBio || ''
  const ctaButtons = settings?.ctaButtons || data?.ctaButtons || []

  return (
    <section style={{ minHeight: '100vh', width: '100%', display: 'flex', alignItems: 'center', position: 'relative', overflow: 'hidden', paddingTop: '80px', background: 'var(--bg-primary)' }}>
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
        <div className="blob" style={{ width: '500px', height: '500px', background: 'var(--neon-primary)', top: '-100px', left: '-150px' }} />
        <div className="blob" style={{ width: '400px', height: '400px', background: 'var(--neon-secondary)', bottom: '-100px', right: '-100px', animationDelay: '-7s' }} />
      </div>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '60px 24px', width: '100%', position: 'relative', zIndex: 1 }}>
        <div className="hero-grid">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(0,245,196,0.08)', border: '1px solid rgba(0,245,196,0.25)', borderRadius: '50px', padding: '6px 16px', fontSize: '0.75rem', color: 'var(--neon-primary)', width: 'fit-content' }}>
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#22c55e' }} />
              Available for opportunities
            </span>

            <h1 style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, lineHeight: 1.05, color: 'var(--text-primary)' }} className="hero-name">
              {name.split(' ').map((word: string, i: number) => (
                <span key={i} style={{ display: 'block', color: i === name.split(' ').length - 1 ? 'var(--neon-primary)' : 'var(--text-primary)', textShadow: i === name.split(' ').length - 1 ? '0 0 40px rgba(0,245,196,0.4)' : 'none' }}>
                  {word}
                </span>
              ))}
            </h1>

            <p style={{ fontSize: '1.125rem', color: 'var(--text-secondary)', lineHeight: 1.6, maxWidth: '480px' }}>
              {title} — <span style={{ color: 'var(--neon-tertiary)', fontWeight: 600 }}>Turning data into growth.</span>
            </p>

            {shortBio && (
              <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)', lineHeight: 1.7, maxWidth: '480px' }}>{shortBio}</p>
            )}

            <div className="hero-buttons">
              {ctaButtons.length > 0 ? ctaButtons.map((btn: any, i: number) => (
                <a key={i} href={btn.url || '#'} style={{
                  display: 'inline-flex', alignItems: 'center', gap: '8px',
                  background: btn.variant === 'primary' ? 'var(--neon-primary)' : btn.variant === 'outline' ? 'transparent' : '#1a1a2e',
                  color: btn.variant === 'primary' ? '#000' : 'var(--text-primary)',
                  border: btn.variant === 'outline' ? '1px solid rgba(255,255,255,0.2)' : 'none',
                  padding: '14px 28px', borderRadius: '50px', fontWeight: 700, textDecoration: 'none', fontSize: '0.9rem', whiteSpace: 'nowrap'
                }}>{btn.label}</a>
              )) : (
                <>
                  <a href="#contact" style={{ display: 'inline-flex', background: 'var(--neon-primary)', color: '#000', padding: '14px 28px', borderRadius: '50px', fontWeight: 700, textDecoration: 'none', fontSize: '0.9rem' }}>Book a Call</a>
                  <a href="#projects" style={{ display: 'inline-flex', border: '1px solid rgba(255,255,255,0.2)', color: 'var(--text-primary)', padding: '14px 28px', borderRadius: '50px', fontWeight: 600, textDecoration: 'none', fontSize: '0.9rem' }}>View My Work</a>
                </>
              )}
            </div>

            <div className="hero-stats">
              {[
                { value: '£1M+', label: 'Monthly Revenue' },
                { value: '8+', label: 'Years Experience' },
                { value: '30+', label: 'Team Led' },
                { value: '5', label: 'Markets' },
              ].map((stat, i) => (
                <div key={i} style={{ textAlign: 'center', padding: '16px', borderRight: i < 3 ? '1px solid rgba(255,255,255,0.08)' : 'none' }}>
                  <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', fontWeight: 800, color: 'var(--neon-primary)', textShadow: '0 0 20px rgba(0,245,196,0.4)' }}>{stat.value}</div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: '4px' }}>{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', position: 'relative' }}>
            <div className="hero-photo-wrapper">
              <div style={{ position: 'absolute', inset: '-3px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--neon-primary), var(--neon-secondary))', zIndex: 0 }} />
              <div style={{ position: 'relative', borderRadius: '50%', overflow: 'hidden', zIndex: 1, background: 'var(--bg-primary)' }} className="hero-photo-inner">
                {settings?.profilePhoto ? (
                  <Image src={urlFor(settings.profilePhoto).width(500).url()} alt={name} fill style={{ objectFit: 'cover' }} />
                ) : data?.profilePhoto ? (
                  <Image src={urlFor(data.profilePhoto).width(500).url()} alt={name} fill style={{ objectFit: 'cover' }} />
                ) : (
                  <div style={{ width: '100%', height: '100%', background: 'linear-gradient(135deg, var(--bg-surface), var(--neon-secondary))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '4rem' }}>👤</div>
                )}
              </div>
              <div style={{ position: 'absolute', bottom: '20px', right: '-10px', background: 'var(--bg-surface)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', padding: '10px 16px', fontSize: '0.75rem', zIndex: 2, backdropFilter: 'blur(12px)' }}>
                <div style={{ color: 'var(--text-muted)', marginBottom: '2px' }}>BASED IN</div>
                <div style={{ color: 'var(--text-primary)', fontWeight: 600 }}>🇬🇧 United Kingdom</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .hero-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 64px; align-items: center; }
        .hero-name { font-size: clamp(3rem, 6vw, 5.5rem); }
        .hero-buttons { display: flex; flex-wrap: wrap; gap: 12px; }
        .hero-stats { display: grid; grid-template-columns: repeat(4, 1fr); border: 1px solid rgba(255,255,255,0.08); border-radius: 16px; overflow: hidden; margin-top: 8px; }
        .hero-photo-wrapper { position: relative; width: 380px; height: 380px; }
        .hero-photo-inner { width: 374px; height: 374px; margin: 3px; }
        @media (max-width: 768px) {
          .hero-grid { grid-template-columns: 1fr; gap: 40px; text-align: center; }
          .hero-grid > div:last-child { order: -1; }
          .hero-name { font-size: 3rem; }
          .hero-buttons { justify-content: center; }
          .hero-stats { grid-template-columns: repeat(2, 1fr); }
          .hero-photo-wrapper { width: 220px; height: 220px; margin: 0 auto; }
          .hero-photo-inner { width: 214px; height: 214px; }
        }
      `}</style>
    </section>
  )
}