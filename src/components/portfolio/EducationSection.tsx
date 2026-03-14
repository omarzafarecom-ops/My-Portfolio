export default function EducationSection({ data, sectionTitle, labelText }: { data: any[], sectionTitle?: string, labelText?: string }) {
  if (!data || data.length === 0) return null

  return (
    <section id="education" style={{ padding: '100px 0', background: 'var(--bg-primary)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
        <div style={{ marginBottom: '60px' }}>
          <span className="section-label">{labelText || 'Academic Background'}</span>
          <h2 className="section-heading">{sectionTitle || 'Learning & Qualifications'}</h2>
        </div>
        <div style={{ position: 'relative', paddingLeft: '40px', borderLeft: '1px solid rgba(0,245,196,0.2)' }}>
          {data.map((item: any, i: number) => (
            <div key={i} style={{ position: 'relative', marginBottom: '32px' }}>
              <div style={{ position: 'absolute', left: '-49px', top: '24px', width: '18px', height: '18px', borderRadius: '50%', border: '2px solid var(--neon-primary)', background: 'var(--bg-primary)', boxShadow: 'var(--glow-primary)' }} />
              <div className="glass-card" style={{ padding: '28px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px', marginBottom: '8px' }}>
                  <div>
                    <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)' }}>{item.institution}</h3>
                    <div style={{ color: 'var(--neon-tertiary)', fontWeight: 600, fontSize: '0.9rem', marginTop: '4px' }}>
                      {item.degree}{item.field ? ` — ${item.field}` : ''}
                    </div>
                    {item.grade && (
                      <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '4px' }}>Grade: {item.grade}</div>
                    )}
                  </div>
                  <span style={{ background: 'rgba(124,58,237,0.1)', border: '1px solid rgba(124,58,237,0.25)', color: '#a78bfa', padding: '4px 12px', borderRadius: '50px', fontSize: '0.75rem', fontWeight: 500, whiteSpace: 'nowrap' }}>
                    {item.startYear}{item.endYear ? ` — ${item.endYear}` : item.current ? ' — Present' : ''}
                  </span>
                </div>
                {item.description && (
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', lineHeight: 1.7, marginTop: '12px' }}>{item.description}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}