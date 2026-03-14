import Image from 'next/image'
import { urlFor } from '@/lib/sanity'

export default function ProjectsSection({ data, sectionTitle, labelText }: { data: any[], sectionTitle?: string, labelText?: string }) {
  if (!data?.length) return null

  return (
    <section id="projects" style={{ padding: '100px 0', background: 'var(--bg-primary)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <span className="section-label">{labelText || 'Portfolio'}</span>
          <h2 className="section-heading">{sectionTitle || 'Featured Projects'}</h2>
        </div>
        <div className="projects-grid">
          {data.map((project: any, i: number) => (
            <div key={i} className="glass-card" style={{ overflow: 'hidden', padding: 0 }}>
              <div style={{ position: 'relative', height: '200px', background: 'var(--bg-surface)' }}>
                {project.thumbnail ? (
                  <Image src={urlFor(project.thumbnail).width(600).url()} alt={project.title} fill style={{ objectFit: 'cover' }} />
                ) : (
                  <div style={{ width: '100%', height: '100%', background: 'linear-gradient(135deg, var(--bg-surface), rgba(124,58,237,0.2))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3rem' }}>🚀</div>
                )}
                {project.featured && (
                  <div style={{ position: 'absolute', top: '12px', right: '12px', background: 'var(--neon-tertiary)', color: '#000', padding: '4px 12px', borderRadius: '50px', fontSize: '0.7rem', fontWeight: 700 }}>FEATURED</div>
                )}
              </div>
              <div style={{ padding: '24px' }}>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '10px' }}>{project.title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', lineHeight: 1.6, marginBottom: '16px' }}>{project.description}</p>
                {project.tags?.length > 0 && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '20px' }}>
                    {project.tags.map((tag: string, j: number) => (
                      <span key={j} style={{ background: 'rgba(0,245,196,0.08)', border: '1px solid rgba(0,245,196,0.2)', color: 'var(--neon-primary)', padding: '4px 12px', borderRadius: '50px', fontSize: '0.75rem' }}>{tag}</span>
                    ))}
                  </div>
                )}
                <div style={{ display: 'flex', gap: '16px' }}>
                  {project.liveUrl && (
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--neon-primary)', fontSize: '0.875rem', fontWeight: 600, textDecoration: 'none' }}>Live →</a>
                  )}
                  {project.githubUrl && (
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', fontWeight: 600, textDecoration: 'none' }}>GitHub →</a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        .projects-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
        @media (max-width: 1024px) { .projects-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 640px) { .projects-grid { grid-template-columns: 1fr; } }
      `}</style>
    </section>
  )
}