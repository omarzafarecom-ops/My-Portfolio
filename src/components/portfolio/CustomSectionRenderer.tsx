import Image from 'next/image'
import { urlFor } from '@/lib/sanity'

function TextSection({ section }: { section: any }) {
  const bg = section.backgroundColor === 'surface' ? 'var(--bg-surface)' : section.backgroundColor === 'custom' ? section.customBgColor : 'var(--bg-primary)'
  return (
    <section id={section.sectionId || 'text-section'} style={{ padding: '100px 0', background: bg }}>
      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '0 24px', textAlign: 'center' }}>
        {section.labelText && <span className="section-label">{section.labelText}</span>}
        {section.heading && <h2 className="section-heading">{section.heading}</h2>}
        {section.subheading && <p style={{ color: 'var(--neon-tertiary)', fontSize: '1.1rem', fontWeight: 600, marginBottom: '24px' }}>{section.subheading}</p>}
        {section.body && (
          <div style={{ color: 'var(--text-secondary)', fontSize: '1rem', lineHeight: 1.8 }}>
            {section.body.map((block: any, i: number) => (
              <p key={i} style={{ marginBottom: '16px' }}>
                {block.children?.map((child: any) => child.text).join('')}
              </p>
            ))}
          </div>
        )}
        {section.ctaLabel && section.ctaUrl && (
          <a href={section.ctaUrl} style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'var(--neon-primary)', color: '#000', padding: '14px 32px', borderRadius: '50px', fontWeight: 700, textDecoration: 'none', fontSize: '0.9rem', marginTop: '32px' }}>
            {section.ctaLabel}
          </a>
        )}
      </div>
    </section>
  )
}

function ImageTextSection({ section }: { section: any }) {
  const bg = section.backgroundColor === 'surface' ? 'var(--bg-surface)' : section.backgroundColor === 'custom' ? section.customBgColor : 'var(--bg-primary)'
  const isLeft = section.imagePosition === 'left'
  const isFull = section.imagePosition === 'full'

  return (
    <section id={section.sectionId || 'image-section'} style={{ padding: '100px 0', background: bg }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
        {isFull ? (
          <div>
            {section.image && (
              <div style={{ position: 'relative', width: '100%', height: '500px', borderRadius: '16px', overflow: 'hidden', marginBottom: '48px' }}>
                <Image src={urlFor(section.image).width(1200).url()} alt={section.heading || 'Section image'} fill style={{ objectFit: 'cover' }} />
              </div>
            )}
            <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
              {section.labelText && <span className="section-label">{section.labelText}</span>}
              {section.heading && <h2 className="section-heading">{section.heading}</h2>}
              {section.subheading && <p style={{ color: 'var(--neon-tertiary)', fontSize: '1.1rem', marginBottom: '24px' }}>{section.subheading}</p>}
              {section.body && (
                <div style={{ color: 'var(--text-secondary)', lineHeight: 1.8 }}>
                  {section.body.map((block: any, i: number) => (
                    <p key={i} style={{ marginBottom: '16px' }}>{block.children?.map((child: any) => child.text).join('')}</p>
                  ))}
                </div>
              )}
              {section.ctaLabel && section.ctaUrl && (
                <a href={section.ctaUrl} style={{ display: 'inline-flex', marginTop: '24px', background: 'var(--neon-primary)', color: '#000', padding: '14px 32px', borderRadius: '50px', fontWeight: 700, textDecoration: 'none' }}>{section.ctaLabel}</a>
              )}
            </div>
          </div>
        ) : (
          <div className="image-text-grid" style={{ flexDirection: isLeft ? 'row' : 'row-reverse' }}>
            {section.image && (
              <div style={{ position: 'relative', flex: 1, minHeight: '400px', borderRadius: '16px', overflow: 'hidden' }}>
                <Image src={urlFor(section.image).width(600).url()} alt={section.heading || 'Section image'} fill style={{ objectFit: 'cover' }} />
              </div>
            )}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '16px' }}>
              {section.labelText && <span className="section-label">{section.labelText}</span>}
              {section.heading && <h2 className="section-heading" style={{ margin: 0 }}>{section.heading}</h2>}
              {section.subheading && <p style={{ color: 'var(--neon-tertiary)', fontSize: '1.1rem', fontWeight: 600 }}>{section.subheading}</p>}
              {section.body && (
                <div style={{ color: 'var(--text-secondary)', lineHeight: 1.8 }}>
                  {section.body.map((block: any, i: number) => (
                    <p key={i} style={{ marginBottom: '12px' }}>{block.children?.map((child: any) => child.text).join('')}</p>
                  ))}
                </div>
              )}
              {section.ctaLabel && section.ctaUrl && (
                <a href={section.ctaUrl} style={{ display: 'inline-flex', width: 'fit-content', background: 'var(--neon-primary)', color: '#000', padding: '14px 28px', borderRadius: '50px', fontWeight: 700, textDecoration: 'none' }}>{section.ctaLabel}</a>
              )}
            </div>
          </div>
        )}
      </div>
      <style>{`
        .image-text-grid { display: flex; gap: 64px; align-items: center; }
        @media (max-width: 768px) { .image-text-grid { flex-direction: column !important; gap: 32px; } }
      `}</style>
    </section>
  )
}

function StatsSection({ section }: { section: any }) {
  const bg = section.backgroundColor === 'surface' ? 'var(--bg-surface)' : section.backgroundColor === 'custom' ? section.customBgColor : 'var(--bg-primary)'
  return (
    <section id={section.sectionId || 'stats-section'} style={{ padding: '100px 0', background: bg }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
        {(section.labelText || section.heading) && (
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            {section.labelText && <span className="section-label">{section.labelText}</span>}
            {section.heading && <h2 className="section-heading">{section.heading}</h2>}
          </div>
        )}
        <div className="stats-grid">
          {section.stats?.map((stat: any, i: number) => (
            <div key={i} style={{ background: 'linear-gradient(135deg, rgba(0,245,196,0.04), rgba(124,58,237,0.04))', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '16px', padding: '40px 24px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: 'linear-gradient(90deg, transparent, var(--neon-primary), transparent)' }} />
              {stat.icon && <div style={{ fontSize: '2rem', marginBottom: '12px' }}>{stat.icon}</div>}
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, color: 'var(--neon-primary)', textShadow: '0 0 30px rgba(0,245,196,0.4)', marginBottom: '8px' }}>{stat.value}</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        .stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px; }
      `}</style>
    </section>
  )
}

function TestimonialsSection({ section }: { section: any }) {
  const bg = section.backgroundColor === 'surface' ? 'var(--bg-surface)' : section.backgroundColor === 'custom' ? section.customBgColor : 'var(--bg-primary)'
  return (
    <section id={section.sectionId || 'testimonials'} style={{ padding: '100px 0', background: bg }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          {section.labelText && <span className="section-label">{section.labelText}</span>}
          {section.heading && <h2 className="section-heading">{section.heading}</h2>}
        </div>
        <div className="testimonials-grid">
          {section.testimonials?.map((t: any, i: number) => (
            <div key={i} className="glass-card" style={{ padding: '32px', position: 'relative' }}>
              <div style={{ fontSize: '3rem', color: 'var(--neon-primary)', lineHeight: 1, marginBottom: '16px', opacity: 0.4 }}>"</div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.7, fontStyle: 'italic', marginBottom: '24px' }}>{t.quote}</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                {t.avatar && (
                  <div style={{ position: 'relative', width: '44px', height: '44px', borderRadius: '50%', overflow: 'hidden', flexShrink: 0 }}>
                    <Image src={urlFor(t.avatar).width(100).url()} alt={t.name} fill style={{ objectFit: 'cover' }} />
                  </div>
                )}
                <div>
                  <div style={{ color: 'var(--text-primary)', fontWeight: 600, fontSize: '0.9rem' }}>{t.name}</div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>{t.role}{t.company ? ` @ ${t.company}` : ''}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        .testimonials-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
        @media (max-width: 1024px) { .testimonials-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 640px) { .testimonials-grid { grid-template-columns: 1fr; } }
      `}</style>
    </section>
  )
}

export default function CustomSectionRenderer({ section }: { section: any }) {
  if (!section) return null

  switch (section.sectionType) {
    case 'text':
      return <TextSection section={section} />
    case 'imageText':
      return <ImageTextSection section={section} />
    case 'stats':
      return <StatsSection section={section} />
    case 'testimonials':
      return <TestimonialsSection section={section} />
    default:
      return null
  }
}