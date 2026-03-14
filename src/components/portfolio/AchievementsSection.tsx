export default function AchievementsSection({ data, sectionTitle, labelText }: { data: any[], sectionTitle?: string, labelText?: string }) {
  if (!data || data.length === 0) return null

  return (
    <section id="achievements" style={{ padding: '100px 0', background: 'var(--bg-surface)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <span className="section-label">{labelText || 'Key Achievements'}</span>
          <h2 className="section-heading">{sectionTitle || 'Results Driven'}</h2>
        </div>
        <div className="achievements-grid">
          {data.map((item: any, i: number) => (
            <div key={i} className="glass-card" style={{ padding: '32px', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: 'linear-gradient(90deg, transparent, var(--neon-primary), transparent)' }} />
              {item.icon && <div style={{ fontSize: '2.5rem', marginBottom: '16px' }}>{item.icon}</div>}
              {item.metric && (
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.75rem', fontWeight: 800, color: 'var(--neon-primary)', marginBottom: '8px' }}>{item.metric}</div>
              )}
              <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '10px' }}>{item.title}</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', lineHeight: 1.6 }}>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        .achievements-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
        @media (max-width: 1024px) { .achievements-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 640px) { .achievements-grid { grid-template-columns: 1fr; } }
      `}</style>
    </section>
  )
}