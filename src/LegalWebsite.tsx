import React, { useEffect, useState } from 'react'
import {
  FileText, Shield, Globe, Award, ChevronDown, ArrowRight,
  CheckCircle, Phone, Mail, MapPin, Lock, Zap,
  Users, Clock, BadgeCheck, MessageCircle, Menu,
  Building2, Search, TrendingUp,
} from 'lucide-react'

const data = {
  brand: {
    name: 'Legal',
    suffix: 'Direct',
    badge: 'PROFESSIONAL',
  },
  nav: {
    links: [
      { id: 'services', label: 'Services' },
      { id: 'why-us', label: 'Why Us' },
      { id: 'faq', label: 'FAQ' },
      { id: 'contact', label: 'Contact' },
    ],
    cta: 'Start a Consultation',
  },
  hero: {
    pill: 'Professional Legal Guidance',
    title: 'Legal Services',
    subtitle: 'Made',
    highlight: 'Simple',
    description:
      'Professional documentation, compliance, and guidance for every need. No jargon, no heavy claims-just clear paths forward.',
    ctaPrimary: 'Get Started',
    ctaSecondary: 'View Services',
    trustBar: [
      { icon: 'Shield', label: '100% Confidential' },
      { icon: 'Clock', label: 'Efficient Turnaround' },
      { icon: 'CheckCircle', label: 'Expert Drafting' },
    ],
  },
  services: {
    label: 'Our Expertise',
    title: 'Choose who you are.',
    titleGradient: "We'll guide you through the rest.",
    description:
      'Select the category that best describes your needs to see how we can assist you.',
    groups: [
      {
        title: 'For Individuals',
        audience: 'Salaried | Families | Property Owners | Seniors',
        problems: [
          "I need to make a Will but don't know how.",
          'Family property dispute / partition issues.',
          'Property registration or name transfer.',
        ],
        items: [
          'Will Drafting & Estate Planning',
          'Family & Matrimonial Matters',
          'Property Documentation & Registration',
          'Civil & Consumer Disputes',
          'Power of Attorney & Legal Notices',
        ],
      },
      {
        title: 'For Businesses & Organisations',
        audience: 'Startups | Companies | Firms | NGOs',
        problems: [
          'How do I register and stay compliant?',
          'Contract drafting and vendor agreements.',
          'Trademark and brand protection.',
        ],
        items: [
          'Company / LLP Registration & Compliance',
          'Contract Drafting & Review',
          'Intellectual Property (Trademark/Copyright)',
          'Labour & Employment Law',
          'Commercial Disputes & Recovery',
        ],
      },
      {
        title: 'For NRIs & International Clients',
        audience: 'Non-Resident Indians | Cross-border Matters',
        problems: [
          "I can't travel-how do I handle property?",
          'Inheritance and succession back home.',
          'Legal representation without travelling.',
        ],
        items: [
          'NRI Property Management & Disputes',
          'Inheritance, Succession & Will Execution',
          'Power of Attorney & Representation',
          'Family Law for NRIs',
          'Documentation & Compliance',
        ],
      },
    ],
    note: 'Clear guidance • Proper documentation • End-to-end support',
  },
  whyUs: {
    label: 'Why Choose Us',
    title: 'Calm, simple, and',
    titleAccent: 'human-focused',
    subtitle: 'legal support.',
    description:
      'We believe legal services should be accessible and understandable. We remove the cognitive overload and focus on what you actually worry about.',
    pills: [
      { icon: 'Shield', label: 'Privacy Focused' },
      { icon: 'MessageCircle', label: 'Simple Language' },
      { icon: 'BadgeCheck', label: 'Proper Ethics' },
    ],
    benefits: [
      { icon: 'Search', title: 'Transparency', desc: 'No hidden fees or complex legal terms. We explain every step clearly.' },
      { icon: 'Zap', title: 'Speed', desc: 'Digitized processes for faster documentation and filings.' },
      { icon: 'Lock', title: 'Security', desc: 'Your documents and data are stored with bank-grade encryption.' },
      { icon: 'TrendingUp', title: 'Growth', desc: 'We handle the legalities so your business or personal assets can grow safely.' },
    ],
  },
  faq: {
    label: 'Common Questions',
    title: 'Everything you',
    titleAccent: 'need to know.',
    items: [
      {
        q: 'Do I need to visit your office in person?',
        a: 'For most documentation and advisory services, everything can be handled remotely via secure video calls and digital document sharing. We only require physical presence when legally mandated for registrations.',
      },
      {
        q: 'How do you handle NRI matters remotely?',
        a: 'We specialize in NRI services, using Power of Attorney and digital compliance to represent you in India without you having to travel.',
      },
      {
        q: 'Are your documents legally binding?',
        a: 'Yes, all our drafts are prepared by qualified legal professionals and comply with relevant Indian or International laws.',
      },
    ],
  },
  contact: {
    label: 'Get in Touch',
    title: 'Ready to',
    titleGradient: 'start?',
    titleSuffix: 'Talk to us today.',
    description: 'We are here to help you navigate your legal journey with clarity and trust.',
    items: [
      { icon: 'Mail', label: 'Email us', value: 'contact@legaldirect.com' },
      { icon: 'Phone', label: 'Call us', value: '+91 98765 43210' },
      { icon: 'MapPin', label: 'Office', value: 'Chancery Chambers, Level 4, New Delhi' },
    ],
    form: {
      title: 'Send a Message',
      placeholders: {
        name: 'Full Name',
        phone: 'Phone Number',
        email: 'Email Address',
      },
      cta: 'Submit Request',
    },
  },
  footer: {
    description:
      'Professional documentation and guidance for individuals, businesses, and NRIs. Building trust through clarity.',
    links: {
      services: ['Estate Planning', 'Company Compliance', 'NRI Property', 'Contract Drafting'],
    },
    disclaimer:
      '© 2026 Legal Direct. Disclaimer: We are a legal service provider, not a law firm. This website is for informational purposes only.',
  },
}

const Icons: Record<string, any> = {
  FileText, Shield, Globe, Award, ChevronDown, ArrowRight,
  CheckCircle, Phone, Mail, MapPin, Lock, Zap,
  Users, Clock, BadgeCheck, MessageCircle, Menu,
  Building2, Search, TrendingUp,
}

const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Playfair+Display:ital,wght@0,700;0,800;1,700&display=swap');
:root {
  --navy:#0F172A; --navy-mid:#F8F5F2; --teal:#2A5A7A; --teal-dark:#1E3A5F;
  --white:#FFFFFF; --cream:#F6F1E8; --cream-deep:#EFE6D8;
  --gold:#B89B5E; --gold-soft:rgba(184,155,94,0.15);
  --text-dark:#1E293B; --text-mid:#334155; --text-muted:#64748B; --text-light:#F8F5F2;
  --glass-bg:rgba(248,245,242,0.04); --glass-border:rgba(42,90,122,0.15);
  --radius-md:16px; --radius-lg:32px; --radius-full:9999px;
}
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
body{font-family:'Inter',sans-serif;background:var(--navy);color:#fff;overflow-x:hidden}
h1,h2,h3,h4{font-family:'Playfair Display',serif;line-height:1.1}
h1{font-size:clamp(2.8rem,5vw,5rem)} h2{font-size:clamp(2.2rem,5vw,3.4rem);margin-bottom:1rem}
p{line-height:1.8;color:var(--text-mid)}
.section p{color:var(--text-mid)}
.container{max-width:1280px;margin:0 auto;padding:0 clamp(1.5rem,5vw,4rem)}
.section{padding:clamp(6rem,12vw,10rem) 0}
.hero{background:var(--navy);padding:10rem 0 5rem;text-align:center}
.hero h1{color:var(--text-light)}
.gradient-text{background:linear-gradient(135deg,var(--gold) 0%,var(--teal) 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent}
.nav{position:fixed;top:0;left:0;right:0;padding:1.5rem 0;z-index:1000;background:rgba(15,23,42,0.95);backdrop-filter:blur(10px);border-bottom:1px solid var(--glass-border)}
.nav-logo{font-weight:700;cursor:pointer}
.nav-links{align-items:center;flex-wrap:wrap}
.nav-link{color:var(--text-light);cursor:pointer;font-weight:500;white-space:nowrap}
.pill{display:inline-flex;align-items:center;gap:.5rem;padding:.5rem 1.2rem;border-radius:var(--radius-full);font-size:.75rem;font-weight:700;text-transform:uppercase;letter-spacing:.1em;background:var(--gold-soft);color:var(--gold);border:1px solid var(--gold)}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:.6rem;padding:1rem 2.2rem;border-radius:var(--radius-full);font-weight:700;cursor:pointer;border:none}
.btn--primary{background:linear-gradient(135deg,var(--teal) 0%,var(--teal-dark) 100%);color:white}
.btn--ghost-light{background:var(--gold-soft);color:var(--gold);border:1px solid var(--gold)}
.hero-actions{display:flex;justify-content:center;gap:1rem;margin-top:2rem;flex-wrap:wrap}
.hero-trust-wrap{margin-top:4rem;border-top:1px solid var(--glass-border);padding-top:1.5rem}
.hero-trust-items{display:flex;justify-content:center;gap:2rem;flex-wrap:wrap;opacity:.75}
.services-section{background:linear-gradient(180deg,var(--cream) 0%,var(--cream-deep) 100%)}
.services-title-accent{color:#8A6A2E}
.card{background:linear-gradient(145deg,rgba(42,90,122,.14) 0%,rgba(184,155,94,.24) 100%),var(--cream);border:1px solid rgba(42,90,122,.18);border-radius:var(--radius-lg);padding:2rem}
.benefit-card{background:linear-gradient(145deg,rgba(42,90,122,.16) 0%,rgba(184,155,94,.26) 100%),#fff;padding:2rem;border-radius:24px;border:1px solid rgba(42,90,122,.18)}
.faq-section{background:var(--navy)}
.faq-list-wrap{background:linear-gradient(145deg,rgba(42,90,122,.14) 0%,rgba(184,155,94,.24) 100%),#fff;border:1px solid rgba(42,90,122,.16);border-radius:var(--radius-lg);padding:1rem}
.faq-item-card{background:linear-gradient(145deg,rgba(42,90,122,.2) 0%,rgba(184,155,94,.28) 100%),#eef2f6;border-radius:16px;border:1px solid rgba(184,155,94,.35);overflow:hidden}
.faq-item-btn{width:100%;padding:1.5rem 2rem;display:flex;justify-content:space-between;align-items:center;border:none;background:transparent;cursor:pointer;text-align:left}
.faq-item-btn:hover{background:rgba(42,90,122,.06)}
.faq-item-question{color:var(--text-dark)}
.faq-item-answer{color:var(--text-mid)}
.contact-info-card{background:linear-gradient(145deg,rgba(42,90,122,.12) 0%,rgba(184,155,94,.2) 100%),#fff;border:1px solid rgba(42,90,122,.14);border-radius:var(--radius-md);padding:1rem 1.1rem}
.reveal{opacity:1;transform:none}
@media (max-width:1024px){
  .container{padding:0 1.25rem}
  .section{padding:4.5rem 0}
  .nav-links{gap:1rem !important;font-size:.9rem}
  .services-grid{grid-template-columns:repeat(2,minmax(0,1fr)) !important}
  .whyus-layout{grid-template-columns:1fr !important;gap:2.25rem !important}
  .contact-layout{grid-template-columns:1fr !important;gap:2.5rem !important}
}
@media (max-width:768px){
  .nav{padding:.85rem 0}
  .nav-links{display:none !important}
  .nav .btn{padding:.65rem 1rem;font-size:.8rem}
  h1{font-size:clamp(2rem,9vw,2.7rem)}
  h2{font-size:clamp(1.7rem,7vw,2.2rem)}
  p{line-height:1.65}
  .hero-actions{flex-direction:column;align-items:stretch;gap:.9rem}
  .hero-actions .btn{width:100%}
  .hero-trust-items{gap:1rem 1.5rem;justify-content:flex-start}
  .card{padding:1.6rem}
  .services-grid{grid-template-columns:1fr !important;gap:1.2rem !important}
  .whyus-benefits-grid{grid-template-columns:1fr !important}
  .faq-item-btn{padding:1rem 1rem;gap:.75rem}
  .faq-item-question{font-size:.95rem !important}
  .faq-item-answer{padding:0 1rem 1rem !important}
  .contact-info-card{padding:.8rem .9rem}
}
@media (min-width:1440px){
  .container{max-width:1360px}
  .section{padding:clamp(5.5rem,8vw,8rem) 0}
  .services-grid{gap:2.2rem}
}
`

function WaveDivider({ fill = 'var(--navy-mid)', className = '' }) {
  return (
    <div className={`wave-divider ${className}`} style={{ width: '100%', overflow: 'hidden', lineHeight: 0 }}>
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none" style={{ display: 'block', width: 'calc(100% + 1.3px)', height: '60px' }}>
        <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" style={{ fill }} />
      </svg>
    </div>
  )
}

function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <nav className={`nav ${scrolled ? 'scrolled' : ''}`}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div className="nav-logo" onClick={() => scrollTo('home')}>
          {data.brand.name}<span>{data.brand.suffix}</span>
          <span className="pill" style={{ fontSize: '0.6rem', padding: '1px 6px', marginLeft: '8px' }}>{data.brand.badge}</span>
        </div>
        <ul className="nav-links" style={{ display: 'flex', gap: '2rem', listStyle: 'none' }}>
          {data.nav.links.map((l) => (
            <li key={l.id}><span className="nav-link" onClick={() => scrollTo(l.id)}>{l.label}</span></li>
          ))}
        </ul>
        <button className="btn btn--primary" onClick={() => scrollTo('contact')}>{data.nav.cta}</button>
      </div>
    </nav>
  )
}

function Hero() {
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  return (
    <section className="hero" id="home">
      <div className="container">
        <div className="reveal">
          <div className="pill" style={{ marginBottom: '2rem' }}>
            <BadgeCheck size={14} style={{ marginRight: '8px' }} />
            {data.hero.pill}
          </div>
          <h1>{data.hero.title} {data.hero.subtitle} <span className="gradient-text">{data.hero.highlight}</span></h1>
          <p style={{ maxWidth: '640px', margin: '2rem auto', fontSize: '1.2rem', color: 'var(--text-light)', opacity: 0.9 }}>
            {data.hero.description}
          </p>
          <div className="hero-actions">
            <button className="btn btn--primary" onClick={() => scrollTo('contact')}>
              {data.hero.ctaPrimary} <ArrowRight size={20} />
            </button>
            <button className="btn btn--ghost-light" onClick={() => scrollTo('services')}>
              {data.hero.ctaSecondary}
            </button>
          </div>
        </div>
        <div className="reveal hero-trust-wrap">
          <div className="hero-trust-items">
            {data.hero.trustBar.map((item, i) => {
              const Icon = Icons[item.icon]
              return (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Icon size={18} color="var(--gold)" />
                  <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>{item.label}</span>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

function Services() {
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  return (
    <section className="section services-section" id="services">
      <div className="container">
        <div className="reveal" style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <div className="pill" style={{ marginBottom: '1rem' }}>{data.services.label}</div>
          <h2 style={{ color: 'var(--text-dark)' }}>{data.services.title}<br /><span className="services-title-accent">{data.services.titleGradient}</span></h2>
          <p style={{ maxWidth: '600px', margin: '0 auto' }}>{data.services.description}</p>
        </div>
        <div className="services-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
          {data.services.groups.map((group, i) => (
            <div key={i} className="card reveal" style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{ marginBottom: '1.5rem' }}>
                <h3 style={{ fontSize: '1.25rem', color: 'var(--text-dark)' }}>{group.title}</h3>
                <p style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--teal)' }}>{group.audience}</p>
              </div>
              <div style={{ marginBottom: '2rem', padding: '1.2rem', background: 'rgba(42,90,122,0.04)', borderRadius: '12px', borderLeft: '4px solid var(--gold)' }}>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-dark)', fontWeight: 600, marginBottom: '0.8rem' }}>Common Concerns:</p>
                <ul style={{ listStyle: 'none', display: 'grid', gap: '0.5rem' }}>
                  {group.problems.map((p, j) => <li key={j} style={{ fontSize: '0.85rem', color: 'var(--text-mid)' }}><span style={{ color: 'var(--gold)' }}>• </span>{p}</li>)}
                </ul>
              </div>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-dark)', fontWeight: 700, marginBottom: '1rem' }}>Key Services:</p>
                <ul style={{ listStyle: 'none', display: 'grid', gap: '0.8rem' }}>
                  {group.items.map((item, j) => (
                    <li key={j} style={{ fontSize: '0.95rem', color: 'var(--text-mid)', display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                      <CheckCircle size={16} color="var(--gold)" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
              <button className="btn btn--primary" style={{ marginTop: '2.5rem', width: '100%', justifyContent: 'space-between' }} onClick={() => scrollTo('contact')}>
                Request Assistance <ArrowRight size={18} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function WhyUs() {
  return (
    <section className="section" id="why-us" style={{ background: 'var(--navy-mid)' }}>
      <div className="container whyus-layout" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '4rem', alignItems: 'center' }}>
        <div className="reveal">
          <div className="pill" style={{ marginBottom: '1.5rem' }}>{data.whyUs.label}</div>
          <h2>{data.whyUs.title} <span style={{ color: 'var(--teal)' }}>{data.whyUs.titleAccent}</span> {data.whyUs.subtitle}</h2>
          <p style={{ margin: '2rem 0', fontSize: '1.1rem' }}>{data.whyUs.description}</p>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            {data.whyUs.pills.map((p, i) => {
              const Icon = Icons[p.icon]
              return (
                <div key={i} className="pill" style={{ background: '#fff', color: 'var(--text-dark)', borderColor: 'var(--glass-border)' }}>
                  <Icon size={14} style={{ marginRight: '8px' }} /> {p.label}
                </div>
              )
            })}
          </div>
        </div>
        <div className="whyus-benefits-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
          {data.whyUs.benefits.map((b, i) => {
            const Icon = Icons[b.icon]
            return (
              <div key={i} className="reveal benefit-card">
                <Icon size={24} color="var(--gold)" style={{ marginBottom: '1rem' }} />
                <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem', color: 'var(--text-dark)' }}>{b.title}</h3>
                <p style={{ fontSize: '0.85rem' }}>{b.desc}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function FAQ() {
  const [open, setOpen] = useState<number | null>(null)
  return (
    <section className="section faq-section" id="faq">
      <div className="container">
        <div className="reveal" style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div className="pill" style={{ marginBottom: '1rem' }}>{data.faq.label}</div>
          <h2 style={{ color: 'var(--text-light)' }}>{data.faq.title} <span style={{ color: 'var(--gold)' }}>{data.faq.titleAccent}</span></h2>
        </div>
        <div className="faq-list-wrap" style={{ maxWidth: '800px', margin: '0 auto', display: 'grid', gap: '1rem' }}>
          {data.faq.items.map((item, i) => (
            <div key={i} className="faq-item-card">
              <button onClick={() => setOpen(open === i ? null : i)} className="faq-item-btn">
                <span className="faq-item-question" style={{ fontWeight: 700, fontSize: '1.1rem' }}>{item.q}</span>
                <ChevronDown size={20} style={{ transform: open === i ? 'rotate(180deg)' : 'none', transition: '0.3s' }} />
              </button>
              {open === i && <div className="faq-item-answer" style={{ padding: '0 2rem 1.5rem', lineHeight: 1.8 }}>{item.a}</div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section className="section" id="contact" style={{ background: 'var(--navy-mid)' }}>
      <div className="container">
        <div className="contact-layout" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '5rem' }}>
          <div className="reveal">
            <div className="pill" style={{ marginBottom: '1.5rem' }}>{data.contact.label}</div>
            <h2>{data.contact.title} <span className="gradient-text">{data.contact.titleGradient}</span> {data.contact.titleSuffix}</h2>
            <p style={{ margin: '2rem 0' }}>{data.contact.description}</p>
            <div style={{ display: 'grid', gap: '1.5rem' }}>
              {data.contact.items.map((item, i) => {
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
            <h3 style={{ color: 'var(--text-dark)' }}>{data.contact.form.title}</h3>
            <form style={{ display: 'grid', gap: '1.2rem', marginTop: '2rem' }}>
              <input style={{ padding: '1rem', borderRadius: '12px', border: '1px solid var(--glass-border)', background: 'var(--navy-mid)' }} placeholder={data.contact.form.placeholders.name} />
              <input style={{ padding: '1rem', borderRadius: '12px', border: '1px solid var(--glass-border)', background: 'var(--navy-mid)' }} placeholder={data.contact.form.placeholders.phone} />
              <input style={{ padding: '1rem', borderRadius: '12px', border: '1px solid var(--glass-border)', background: 'var(--navy-mid)' }} placeholder={data.contact.form.placeholders.email} />
              <button className="btn btn--primary" style={{ marginTop: '1rem' }}>{data.contact.form.cta}</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer style={{ background: 'var(--navy)', color: 'white', padding: '5rem 0 2rem' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '4rem', marginBottom: '4rem' }}>
          <div>
            <div className="nav-logo" style={{ fontSize: '1.8rem', marginBottom: '1.5rem' }}>
              {data.brand.name}<span>{data.brand.suffix}</span>
            </div>
            <p style={{ color: 'rgba(255,255,255,0.7)', maxWidth: '300px' }}>{data.footer.description}</p>
          </div>
          <div>
            <h4 style={{ color: 'var(--gold)', marginBottom: '1.5rem', fontSize: '0.9rem', textTransform: 'uppercase' }}>Services</h4>
            <ul style={{ listStyle: 'none', display: 'grid', gap: '0.8rem' }}>
              {data.footer.links.services.map((s, i) => <li key={i} style={{ opacity: 0.8, fontSize: '0.9rem' }}>{s}</li>)}
            </ul>
          </div>
        </div>
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '2rem', fontSize: '0.8rem', opacity: 0.5, textAlign: 'center' }}>
          {data.footer.disclaimer}
        </div>
      </div>
    </footer>
  )
}

export default function LegalWebsite() {
  return (
    <>
      <style>{STYLES}</style>
      <main>
        <Nav />
        <Hero />
        <WaveDivider fill="var(--navy-mid)" />
        <Services />
        <WaveDivider fill="#F8F5F2" />
        <WhyUs />
        <WaveDivider fill="#0F172A" />
        <FAQ />
        <WaveDivider fill="#F8F5F2" />
        <Contact />
        <Footer />
      </main>
    </>
  )
}

