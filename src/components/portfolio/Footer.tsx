'use client'

export default function Footer({ settings, sectionTitle, labelText }: { settings: any, sectionTitle?: string, labelText?: string }) {
  const name = settings?.name || ''
  const tagline = settings?.tagline || ''
  const shortBio = settings?.shortBio || ''
  const email = settings?.email || ''

  const navLinks = [
    { label: 'Experience', href: '#experience' },
    { label: 'Achievements', href: '#achievements' },
    { label: 'Projects', href: '#projects' },
    { label: 'Skills', href: '#skills' },
    { label: 'Education', href: '#education' },
  ]

  const socialLinks = [
    { label: 'LinkedIn', href: settings?.linkedin },
    { label: 'GitHub', href: settings?.github },
    { label: 'Twitter/X', href: settings?.twitter },
    { label: 'Instagram', href: settings?.instagram },
  ].filter(s => s.href)

  return (
    <footer id="contact" style={{ background: '#030305', borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '80px', paddingBottom: '40px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <span className="section-label">{labelText || 'Get In Touch'}</span>
          <h2 className="section-heading">{sectionTitle || "Let's Work Together"}</h2>
          {email && (
            <a href={"mailto:" + email} style={{ display: 'inline-block', marginTop: '24px', background: 'var(--neon-primary)', color: '#000', padding: '14px 32px', borderRadius: '50px', fontWeight: 700, textDecoration: 'none', fontSize: '1rem' }}>{email}</a>
          )}
        </div>

        <div className="footer-grid">
          <div>
            <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', fontWeight: 800, color: 'var(--neon-primary)', marginBottom: '8px' }}>{name}</div>
            <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '12px' }}>{tagline}</div>
            {shortBio && <p style={{ color: 'var(--text-muted)', fontSize: '0.825rem', lineHeight: 1.6, maxWidth: '280px' }}>{shortBio}</p>}
          </div>
          <div>
            <h4 style={{ fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '20px' }}>Quick Links</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {navLinks.map(link => (
                <a key={link.href} href={link.href} style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '0.875rem' }}>{link.label}</a>
              ))}
            </div>
          </div>
          <div>
            <h4 style={{ fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '20px' }}>Social</h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              {socialLinks.map(s => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', color: 'var(--text-secondary)', padding: '8px 16px', borderRadius: '50px', fontSize: '0.8rem', textDecoration: 'none' }}>{s.label}</a>
              ))}
            </div>
          </div>
        </div>

        <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', marginTop: '60px', paddingTop: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>© 2026 {name}. All rights reserved.</p>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>Built with Next.js + Sanity</p>
        </div>
      </div>
      <style>{`
        .footer-grid { display: grid; grid-template-columns: 2fr 1fr 1fr; gap: 48px; }
        @media (max-width: 768px) { .footer-grid { grid-template-columns: 1fr; gap: 40px; } }
      `}</style>
    </footer>
  )
}