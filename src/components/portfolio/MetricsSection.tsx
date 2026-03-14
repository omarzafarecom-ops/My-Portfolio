'use client'
import { useEffect, useRef } from 'react'

const metrics = [
  { value: 1, suffix: 'M+', prefix: '£', label: 'Monthly Revenue', icon: '💰', color: 'var(--neon-primary)' },
  { value: 8, suffix: '+', prefix: '', label: 'Years Experience', icon: '📅', color: 'var(--neon-secondary)' },
  { value: 30, suffix: '+', prefix: '', label: 'Team Members Led', icon: '👥', color: 'var(--neon-tertiary)' },
  { value: 5, suffix: '', prefix: '', label: 'Global Markets', icon: '🌍', color: 'var(--neon-primary)' },
  { value: 98, suffix: '%', prefix: '', label: 'SLA Compliance', icon: '✅', color: 'var(--neon-secondary)' },
  { value: 7, suffix: '-Figure', prefix: '', label: 'Annual Revenue', icon: '📈', color: 'var(--neon-tertiary)' },
]

export default function MetricsSection({ settings, sectionTitle, labelText }: { settings: any, sectionTitle?: string, labelText?: string }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('.counter').forEach((el: any) => {
            const target = parseInt(el.dataset.target)
            let current = 0
            const step = target / 60
            const timer = setInterval(() => {
              current += step
              if (current >= target) { current = target; clearInterval(timer) }
              el.textContent = Math.floor(current).toLocaleString()
            }, 30)
          })
        }
      })
    }, { threshold: 0.3 })
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section style={{ padding: '80px 0', background: 'var(--bg-surface)', borderTop: '1px solid rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.05)' }} ref={ref}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <span className="section-label">{labelText || 'By The Numbers'}</span>
          <h2 className="section-heading">{sectionTitle || 'Results That Speak'}</h2>
        </div>
        <div className="metrics-grid">
          {metrics.map((m, i) => (
            <div key={i} style={{ background: 'linear-gradient(135deg, rgba(0,245,196,0.04), rgba(124,58,237,0.04))', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '16px', padding: '32px 24px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: `linear-gradient(90deg, transparent, ${m.color}, transparent)` }} />
              <div style={{ fontSize: '2rem', marginBottom: '12px' }}>{m.icon}</div>
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', fontWeight: 800, color: m.color, lineHeight: 1, marginBottom: '8px' }}>
                {m.prefix}<span className="counter" data-target={m.value}>{m.value}</span>{m.suffix}
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{m.label}</div>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        .metrics-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
        @media (max-width: 768px) { .metrics-grid { grid-template-columns: repeat(2, 1fr); gap: 12px; } }
      `}</style>
    </section>
  )
}