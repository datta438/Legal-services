import { useState, useEffect, useRef } from 'react'
import {
  FileText, Shield, Globe, Award, ChevronDown, ArrowRight,
  CheckCircle, Phone, Mail, MapPin, Lock, Zap,
  Users, Clock, BadgeCheck, MessageCircle, X, Menu,
  Building2, Search, TrendingUp
} from 'lucide-react'

/* ─── Icon Mapper ─── */
const Icons = {
  FileText, Shield, Globe, Award, ChevronDown, ArrowRight,
  CheckCircle, Phone, Mail, MapPin, Lock, Zap,
  Users, Clock, BadgeCheck, MessageCircle, X, Menu,
  Building2, Search, TrendingUp
}

/* ─── Shared Hooks ─── */
export function useScrollReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const io = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.12 }
    )
    els.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])
}

export function WaveDivider({ fill = 'var(--navy-mid)', className = '' }) {
  return (
    <div className={`wave-divider ${className}`} style={{ width: '100%', overflow: 'hidden', lineHeight: 0 }}>
      <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none" style={{ position: 'relative', display: 'block', width: 'calc(100% + 1.3px)', height: '60px' }}>
        <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" style={{ fill }}></path>
      </svg>
    </div>
  )
}

/* ─── Components ─── */

export function Nav({ content, brand }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <>
      <nav className={`nav ${scrolled ? 'scrolled' : ''}`}>
        <div className="container flex-b" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div className="nav-logo" style={{ cursor: 'pointer' }} onClick={() => scrollTo('home')}>
            {brand.name}<span>{brand.suffix}</span>
            <span className="pill" style={{ fontSize: '0.6rem', padding: '1px 6px', marginLeft: '8px' }}>{brand.badge}</span>
          </div>
          
          <ul className="nav-links" style={{ display: 'flex', gap: '2rem', listStyle: 'none' }}>
            {content.links.map(l => (
              <li key={l.id}>
                <span className="nav-link" onClick={() => scrollTo(l.id)}>{l.label}</span>
              </li>
            ))}
          </ul>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <button className="btn btn--primary btn--sm" onClick={() => scrollTo('contact')}>
              {content.cta}
            </button>
            <div className="hamburger" style={{ display: 'none' }} onClick={() => setMenuOpen(true)}>
              <Menu color="white" />
            </div>
          </div>
        </div>
      </nav>
    </>
  )
}

export function Hero({ content }) {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section className="hero" id="home" style={{ textAlign: 'center' }}>
      <div className="hero-glow"></div>
      <div className="container">
        <div className="reveal">
          <div className="pill" style={{ marginBottom: '2rem' }}>
            <BadgeCheck size={14} style={{ marginRight: '8px' }} />
            {content.pill}
          </div>
          <h1>
            {content.title} {content.subtitle} <span className="gradient-text">{content.highlight}</span>
          </h1>
          <p style={{ maxWidth: '640px', margin: '2rem auto', fontSize: '1.2rem', color: 'var(--text-light)', opacity: 0.9 }}>
            {content.description}
          </p>
          <div className="hero-actions">
            <button className="btn btn--primary btn--lg" onClick={() => scrollTo('contact')}>
              {content.ctaPrimary} <ArrowRight size={20} />
            </button>
            <button className="btn btn--ghost-light" onClick={() => scrollTo('services')}>
              {content.ctaSecondary}
            </button>
          </div>
        </div>

        <div className="reveal hero-trust-wrap">
          <div className="hero-trust-items">
            {content.trustBar.map((item, i) => {
              const Icon = Icons[item.icon]
              return (
                <div key={i} className="trust-item">
                  <Icon size={20} color="var(--gold)" />
                  <span style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-light)' }}>{item.label}</span>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export function Services({ content }) {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  
  return (
    <section className="section services-section" id="services">
      <div className="container">
        <div className="reveal" style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <div className="pill" style={{ marginBottom: '1rem' }}>{content.label}</div>
          <h2 style={{ color: 'var(--text-dark)' }}>{content.title}<br /><span className="services-title-accent">{content.titleGradient}</span></h2>
          <p style={{ maxWidth: '600px', margin: '0 auto', color: 'var(--text-mid)', opacity: 0.95 }}>{content.description}</p>
        </div>

        <div className="services-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
          {content.groups.map((group, i) => {
            return (
              <div key={i} className="card reveal" style={{ display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1.5rem' }}>
                  <div>
                    <h3 style={{ fontSize: '1.25rem', color: 'var(--text-dark)' }}>{group.title}</h3>
                    <p style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--teal)' }}>{group.audience}</p>
                  </div>
                </div>

                <div style={{ marginBottom: '2rem', padding: '1.2rem', background: 'rgba(42, 90, 122, 0.04)', borderRadius: '12px', borderLeft: '4px solid var(--gold)' }}>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-dark)', fontWeight: 600, marginBottom: '0.8rem' }}>Common Concerns:</p>
                  <ul style={{ listStyle: 'none', display: 'grid', gap: '0.5rem' }}>
                    {group.problems.map((p, j) => (
                      <li key={j} style={{ fontSize: '0.85rem', color: 'var(--text-mid)', display: 'flex', gap: '0.5rem' }}>
                        <span style={{ color: 'var(--gold)' }}>•</span> {p}
                      </li>
                    ))}
                  </ul>
                </div>

                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-dark)', fontWeight: 700, marginBottom: '1rem' }}>Key Services:</p>
                  <ul style={{ listStyle: 'none', display: 'grid', gap: '0.8rem' }}>
                    {group.items.map((item, j) => (
                      <li key={j} style={{ fontSize: '0.95rem', color: 'var(--text-mid)', display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                        <CheckCircle size={16} color="var(--gold)" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <button className="btn btn--primary" style={{ marginTop: '2.5rem', width: '100%', justifyContent: 'space-between' }} onClick={() => scrollTo('contact')}>
                  Request Assistance <ArrowRight size={18} />
                </button>
              </div>
            )
          })}
        </div>

        <div style={{ textAlign: 'center', marginTop: '4rem', opacity: 0.6, fontSize: '0.9rem' }}>
          {content.note}
        </div>
      </div>
    </section>
  )
}

export function WhyUs({ content }) {
  return (
    <section className="section" id="why-us" style={{ background: 'var(--navy-mid)' }}>
      <div className="container whyus-layout" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '4rem', alignItems: 'center' }}>
        <div className="reveal">
          <div className="pill" style={{ marginBottom: '1.5rem' }}>{content.label}</div>
          <h2>{content.title} <span style={{ color: 'var(--teal)' }}>{content.titleAccent}</span> {content.subtitle}</h2>
          <p style={{ margin: '2rem 0', fontSize: '1.1rem' }}>{content.description}</p>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            {content.pills.map((p, i) => {
              const Icon = Icons[p.icon]
              return (
                <div key={i} className="pill" style={{ background: 'var(--white)', color: 'var(--text-dark)', borderColor: 'var(--glass-border)' }}>
                  <Icon size={14} style={{ marginRight: '8px' }} /> {p.label}
                </div>
              )
            })}
          </div>
        </div>

        <div className="whyus-benefits-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
          {content.benefits.map((b, i) => {
            const Icon = Icons[b.icon]
            return (
              <div key={i} className="reveal benefit-card">
                <Icon size={24} color="var(--gold)" style={{ marginBottom: '1rem' }} />
                <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>{b.title}</h3>
                <p style={{ fontSize: '0.85rem' }}>{b.desc}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export function FAQ({ content }) {
  const [open, setOpen] = useState(null)
  return (
    <section className="section faq-section" id="faq">
      <div className="container">
        <div className="reveal" style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div className="pill" style={{ marginBottom: '1rem' }}>{content.label}</div>
          <h2 style={{ color: 'var(--text-light)' }}>{content.title} <span style={{ color: 'var(--gold)' }}>{content.titleAccent}</span></h2>
        </div>
        <div className="faq-list-wrap" style={{ maxWidth: '800px', margin: '0 auto', display: 'grid', gap: '1rem' }}>
          {content.items.map((item, i) => (
            <div key={i} className="faq-item-card">
              <button 
                onClick={() => setOpen(open === i ? null : i)}
                className="faq-item-btn"
              >
                <span className="faq-item-question" style={{ fontWeight: 700, fontSize: '1.1rem' }}>{item.q}</span>
                <ChevronDown size={20} style={{ transform: open === i ? 'rotate(180deg)' : 'none', transition: '0.3s' }} />
              </button>
              {open === i && (
                <div className="faq-item-answer" style={{ padding: '0 2rem 1.5rem', lineHeight: 1.8 }}>
                  {item.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Contact({ content }) {
  return (
    <section className="section" id="contact" style={{ background: 'var(--navy-mid)' }}>
      <div className="container">
        <div className="contact-layout" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '5rem' }}>
          <div className="reveal">
            <div className="pill" style={{ marginBottom: '1.5rem' }}>{content.label}</div>
            <h2>{content.title} <span className="gradient-text">{content.titleGradient}</span> {content.titleSuffix}</h2>
            <p style={{ margin: '2rem 0' }}>{content.description}</p>
            <div style={{ display: 'grid', gap: '1.5rem' }}>
              {content.items.map((item, i) => {
                const Icon = Icons[item.icon]
                return (
                  <div key={i} className="contact-info-card" style={{ display: 'flex', alignItems: 'center', gap: '1.2rem' }}>
                    <div style={{ background: 'var(--gold-soft)', padding: '0.8rem', borderRadius: '12px' }}>
                      <Icon color="var(--gold)" size={20} />
                    </div>
                    <div>
                      <p style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted)' }}>{item.label}</p>
                      <p style={{ fontWeight: 600, color: 'var(--text-dark)' }}>{item.value}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="card reveal" style={{ padding: '3rem' }}>
             <h3>{content.form.title}</h3>
             <form style={{ display: 'grid', gap: '1.2rem', marginTop: '2rem' }}>
               <input style={{ padding: '1rem', borderRadius: '12px', border: '1px solid var(--glass-border)', background: 'var(--navy-mid)' }} placeholder={content.form.placeholders.name} />
               <input style={{ padding: '1rem', borderRadius: '12px', border: '1px solid var(--glass-border)', background: 'var(--navy-mid)' }} placeholder={content.form.placeholders.phone} />
               <input style={{ padding: '1rem', borderRadius: '12px', border: '1px solid var(--glass-border)', background: 'var(--navy-mid)' }} placeholder={content.form.placeholders.email} />
               <button className="btn btn--primary btn--lg" style={{ marginTop: '1rem' }}>{content.form.cta}</button>
             </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Footer({ content, brand }) {
  return (
    <footer style={{ background: 'var(--navy)', color: 'white', padding: '5rem 0 2rem' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: '4rem', marginBottom: '4rem' }}>
          <div>
            <div className="nav-logo" style={{ fontSize: '1.8rem', marginBottom: '1.5rem' }}>
              {brand.name}<span>{brand.suffix}</span>
            </div>
            <p style={{ color: 'rgba(255,255,255,0.7)', maxWidth: '300px' }}>{content.description}</p>
          </div>
          <div>
            <h4 style={{ color: 'var(--gold)', marginBottom: '1.5rem', fontSize: '0.9rem', textTransform: 'uppercase' }}>Services</h4>
            <ul style={{ listStyle: 'none', display: 'grid', gap: '0.8rem' }}>
              {content.links.services.map((s, i) => <li key={i} style={{ opacity: 0.8, fontSize: '0.9rem' }}>{s}</li>)}
            </ul>
          </div>
        </div>
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '2rem', fontSize: '0.8rem', opacity: 0.5, textAlign: 'center' }}>
          {content.disclaimer}
        </div>
      </div>
    </footer>
  )
}
