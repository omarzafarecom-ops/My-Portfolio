export default function ExperienceSection({ data, sectionTitle, labelText }: { data: any[], sectionTitle?: string, labelText?: string }) {
  if (!data || data.length === 0) return null

  const formatDate = (dateStr: string) => {
    if (!dateStr) return ''
    const [year, month] = dateStr.split('-')
    const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
    return month ? `${months[parseInt(month) - 1]} ${year}` : year
  }

  return (
    <section id="experience" style={{ padding: '100px 0', background: 'var(--bg-primary)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
        <div style={{ marginBottom: '60px' }}>
          <span className="section-label">{labelText || 'Career Path'}</span>
          <h2 className="section-heading">{sectionTitle || 'Work Experience'}</h2>
        </div>
        <div style={{ position: 'relative', paddingLeft: '40px', borderLeft: '1px solid rgba(0,245,196,0.2)' }}>
          {data.map((item: any, i: number) => (
            <div key={i} style={{ position: 'relative', marginBottom: '40px' }}>
              <div style={{ position: 'absolute', left: '-49px', top: '24px', width: '18px', height: '18px', borderRadius: '50%', border: '2px solid var(--neon-primary)', background: 'var(--bg-primary)', boxShadow: 'var(--glow-primary)' }} />
              <div className="glass-card" style={{ padding: '28px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px', marginBottom: '8px' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                      <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', fontWeight: 700, color: 'var(--text-primary)' }}>{item.company}</h3>
                      {item.current && (
                        <span style={{ background: 'rgba(0,245,196,0.1)', border: '1px solid rgba(0,245,196,0.3)', color: 'var(--neon-primary)', padding: '2px 10px', borderRadius: '50px', fontSize: '0.7rem', fontWeight: 600 }}>CURRENT</span>
                      )}
                    </div>
                    <div style={{ color: 'var(--neon-tertiary)', fontWeight: 600, fontSize: '0.95rem', marginTop: '4px' }}>{item.role}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span style={{ background: 'rgba(124,58,237,0.1)', border: '1px solid rgba(124,58,237,0.25)', color: '#a78bfa', padding: '4px 12px', borderRadius: '50px', fontSize: '0.75rem', fontWeight: 500 }}>
                      {formatDate(item.startDate)} — {item.current ? 'Present' : formatDate(item.endDate)}
                    </span>
                    {item.location && (
                      <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem', marginTop: '6px' }}>📍 {item.location}</div>
                    )}
                  </div>
                </div>
                {item.description && (
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.7, marginTop: '12px' }}>{item.description}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}