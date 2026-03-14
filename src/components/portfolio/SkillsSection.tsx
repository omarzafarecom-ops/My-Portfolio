'use client'

export default function SkillsSection({ data, sectionTitle, labelText }: { data: any[], sectionTitle?: string, labelText?: string }) {
  if (!data?.length) return null

  const categories = [...new Set(data.map((s: any) => s.category).filter(Boolean))]

  return (
    <section id="skills" style={{ padding: '100px 0', background: 'var(--bg-surface)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <span className="section-label">{labelText || 'Expertise'}</span>
          <h2 className="section-heading">{sectionTitle || 'Skills & Tools'}</h2>
        </div>
        {categories.map((cat: any, i: number) => (
          <div key={i} style={{ marginBottom: '48px' }}>
            <h3 style={{ fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--neon-tertiary)', marginBottom: '20px' }}>{cat}</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
              {data.filter((s: any) => s.category === cat).map((skill: any, j: number) => (
                <div key={j} style={{ background: 'rgba(0,245,196,0.05)', border: '1px solid rgba(0,245,196,0.15)', borderRadius: '12px', padding: '12px 20px' }}>
                  <div style={{ color: 'var(--text-primary)', fontSize: '0.875rem', fontWeight: 500, marginBottom: skill.proficiency ? '8px' : '0' }}>{skill.name}</div>
                  {skill.proficiency && (
                    <div style={{ display: 'flex', gap: '4px' }}>
                      {Array.from({ length: 5 }).map((_, k) => (
                        <div key={k} style={{ width: '6px', height: '6px', borderRadius: '50%', background: k < skill.proficiency ? 'var(--neon-primary)' : 'rgba(255,255,255,0.1)', boxShadow: k < skill.proficiency ? '0 0 6px rgba(0,245,196,0.6)' : 'none' }} />
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}