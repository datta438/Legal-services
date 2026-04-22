import React, { useState, useEffect, useRef, FC, SVGProps } from 'react';

/**
 * ─── TYPES & INTERFACES ───
 */
interface BrandData {
  name: string;
  suffix: string;
  badge: string;
  logoColor: string;
}

interface NavLink {
  id: string;
  label: string;
}

interface NavData {
  links: NavLink[];
  cta: string;
}

interface TrustBarItem {
  icon: keyof typeof Icons;
  label: string;
}

interface HeroData {
  pill: string;
  title: string;
  subtitle: string;
  highlight: string;
  description: string;
  ctaPrimary: string;
  ctaSecondary: string;
  trustBar: TrustBarItem[];
}

interface ServiceGroup {
  title: string;
  audience: string;
  problems: string[];
  items: string[];
}

interface ServicesData {
  label: string;
  title: string;
  titleGradient: string;
  description: string;
  groups: ServiceGroup[];
  note: string;
}

interface Benefit {
  icon: keyof typeof Icons;
  title: string;
  desc: string;
}

interface WhyUsData {
  label: string;
  title: string;
  titleAccent: string;
  subtitle: string;
  description: string;
  pills: { icon: keyof typeof Icons; label: string }[];
  benefits: Benefit[];
}

interface FAQItem {
  q: string;
  a: string;
}

interface FAQData {
  label: string;
  title: string;
  titleAccent: string;
  items: FAQItem[];
}

interface ContactItem {
  icon: keyof typeof Icons;
  label: string;
  value: string;
}

interface ContactData {
  label: string;
  title: string;
  titleGradient: string;
  titleSuffix: string;
  description: string;
  items: ContactItem[];
  form: {
    title: string;
    placeholders: { name: string; phone: string; email: string };
    cta: string;
  };
}

interface FooterData {
  description: string;
  links: { services: string[] };
  disclaimer: string;
}

interface SiteData {
  brand: BrandData;
  nav: NavData;
  hero: HeroData;
  services: ServicesData;
  whyUs: WhyUsData;
  faq: FAQData;
  contact: ContactData;
  footer: FooterData;
}

/**
 * ─── STYLES (Inlined index.css) ───
 */
const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Playfair+Display:ital,wght@0,700;0,800;1,700&display=swap');

:root {
  --navy:        #0F172A;
  --navy-glow:   #1E293B;
  --navy-light:  #334155;
  --navy-mid:    #F8F5F2;
  --teal:        #2A5A7A;
  --teal-dark:   #1E3A5F;
  --teal-soft:   rgba(42, 90, 122, 0.12);
  --gold:        #B89B5E;
  --gold-soft:   rgba(184, 155, 94, 0.15);
  --gold-light:  #F8F5F2;
  --rose-gold:   #E5DED4;
  --text-dark:   #1E293B;
  --text-mid:    #334155;
  --text-muted:  #64748B;
  --text-light:  #F8F5F2;
  --text-white:  #FFFFFF;
  --white:       #FFFFFF;
  --cream:       #F6F1E8;
  --cream-deep:  #EFE6D8;
  --glass-bg:    rgba(248, 245, 242, 0.04);
  --glass-border: rgba(42, 90, 122, 0.15);
  --glass-hover: rgba(248, 245, 242, 0.08);
  --shadow-sm:   0 2px 8px rgba(15, 23, 42, 0.08);
  --shadow-md:   0 8px 32px rgba(15, 23, 42, 0.12);
  --shadow-lg:   0 24px 64px rgba(15, 23, 42, 0.15);
  --shadow-xl:   0 40px 100px rgba(15, 23, 42, 0.2);
  --radius-sm:   8px;
  --radius-md:   16px;
  --radius-lg:   32px;
  --radius-xl:   48px;
  --radius-full: 9999px;
  --font-serif:  'Playfair Display', Georgia, serif;
  --font-sans:   'Inter', -apple-system, sans-serif;
  --transition-base:   0.3s cubic-bezier(0.4, 0, 0.2, 1);
  --transition-smooth: 0.5s cubic-bezier(0.16, 1, 0.3, 1);
}

.legal-site-root *, .legal-site-root *::before, .legal-site-root *::after { box-sizing: border-box; margin: 0; padding: 0; }
.legal-site-root {
  font-family: var(--font-sans);
  background: var(--navy);
  color: var(--white);
  overflow-x: hidden;
  -webkit-font-smoothing: antialiased;
}

.legal-site-root h1, .legal-site-root h2, .legal-site-root h3, .legal-site-root h4 { font-family: var(--font-serif); line-height: 1.1; color: var(--text-dark); }
.legal-site-root .hero h1, .legal-site-root .cta-banner h2 { color: var(--text-light) !important; }
.legal-site-root section:not(.hero):not(.stats-band):not(.cta-banner):not(footer) h2 { color: var(--text-dark); }
.legal-site-root h1 { font-size: clamp(2.8rem, 5vw, 5rem); font-weight: 800; letter-spacing: -0.02em; }
.legal-site-root h2 { font-size: clamp(2.2rem, 5vw, 3.4rem); font-weight: 800; letter-spacing: -0.02em; margin-bottom: 1rem; }
.legal-site-root p { line-height: 1.8; color: var(--text-muted); }
.legal-site-root .section p { color: var(--text-mid); }
.legal-site-root .container { max-width: 1280px; margin: 0 auto; padding: 0 clamp(1.5rem, 5vw, 4rem); }
.legal-site-root .section { padding: clamp(6rem, 12vw, 10rem) 0; }

.legal-site-root .card {
  background: linear-gradient(145deg, rgba(42, 90, 122, 0.14) 0%, rgba(184, 155, 94, 0.24) 100%), var(--cream);
  border: 1px solid rgba(42, 90, 122, 0.18);
  border-radius: var(--radius-lg);
  padding: 3rem;
  transition: all var(--transition-smooth);
  box-shadow: var(--shadow-md);
}
.legal-site-root .card:hover { transform: translateY(-10px); box-shadow: var(--shadow-xl); border-color: var(--gold); }

.legal-site-root .benefit-card {
  background: linear-gradient(145deg, rgba(42, 90, 122, 0.16) 0%, rgba(184, 155, 94, 0.26) 100%), var(--white);
  padding: 2rem;
  border-radius: 24px;
  border: 1px solid rgba(42, 90, 122, 0.18);
  box-shadow: var(--shadow-sm);
}

.legal-site-root .contact-info-card {
  background: linear-gradient(145deg, rgba(42, 90, 122, 0.12) 0%, rgba(184, 155, 94, 0.2) 100%), var(--white);
  border: 1px solid rgba(42, 90, 122, 0.14);
  border-radius: var(--radius-md);
  padding: 1rem 1.1rem;
}

.legal-site-root .faq-list-wrap {
  background: linear-gradient(145deg, rgba(42, 90, 122, 0.14) 0%, rgba(184, 155, 94, 0.24) 100%), var(--white);
  border: 1px solid rgba(42, 90, 122, 0.16);
  border-radius: var(--radius-lg);
  padding: 1rem;
}

.legal-site-root .reveal { opacity: 0; transform: translateY(30px); transition: all 0.8s var(--transition-smooth); }
.legal-site-root .reveal.visible { opacity: 1; transform: translateY(0); }
.legal-site-root .gradient-text { background: linear-gradient(135deg, var(--gold) 0%, var(--teal) 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }

@keyframes glow { 0%, 100% { transform: scale(1); opacity: 0.5; } 50% { transform: scale(1.1); opacity: 0.8; } }

.legal-site-root .nav { position: fixed; top: 0; left: 0; right: 0; padding: 1.5rem 0; z-index: 1000; transition: all 0.3s ease; }
.legal-site-root .nav.scrolled { background: rgba(15, 23, 42, 0.95); backdrop-filter: blur(10px); padding: 1rem 0; border-bottom: 1px solid var(--glass-border); }
.legal-site-root .nav-link { color: var(--text-light); cursor: pointer; font-weight: 500; }

.legal-site-root .hero {
  background: var(--navy); min-height: 100vh; display: flex; align-items: center; justify-content: center; position: relative; overflow: hidden; padding: 6rem 0;
}
.legal-site-root .hero-glow {
  position: absolute; top: 50%; left: 50%; width: 60vw; height: 60vw; background: radial-gradient(circle, var(--navy-glow) 0%, transparent 70%); transform: translate(-50%, -50%); z-index: 1; pointer-events: none; animation: glow 8s infinite ease-in-out;
}
.legal-site-root .hero::after {
  content: ''; position: absolute; top: 0; left: 0; right: 0; bottom: 0; background-image: radial-gradient(var(--teal-soft) 1px, transparent 1px); background-size: 40px 40px; opacity: 0.1; pointer-events: none;
}
.legal-site-root .hero .container { position: relative; z-index: 2; width: 100%; }
.legal-site-root .hero-actions { display: flex; justify-content: center; gap: 1.5rem; margin-top: 3.5rem; flex-wrap: wrap; }
.legal-site-root .btn--ghost-light { background: transparent; color: var(--gold); border: 1px solid var(--gold); }
.legal-site-root .btn--ghost-light:hover { background: var(--gold-soft); border-color: var(--gold); }
.legal-site-root .hero-trust-wrap { margin-top: 6rem; padding-top: 2.5rem; border-top: 1px solid var(--glass-border); position: relative; }
.legal-site-root .hero-trust-items { display: flex; justify-content: center; gap: clamp(1.5rem, 5vw, 4rem); flex-wrap: wrap; }
.legal-site-root .trust-item { display: flex; align-items: center; gap: 0.75rem; opacity: 0.8; transition: opacity 0.3s ease; }
.legal-site-root .trust-item:hover { opacity: 1; }

@media (max-width: 768px) {
  .legal-site-root h1 { font-size: clamp(2.8rem, 5vw, 5rem); }
  .legal-site-root .nav-links { display: none; }
  .legal-site-root .hero-actions { flex-direction: column; }
}
`;

/**
 * ─── ICONS (Custom SVG Components) ───
 */
const Icons = {
  Shield: (props: SVGProps<SVGSVGElement>) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
  FileText: (props: SVGProps<SVGSVGElement>) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>,
  Globe: (props: SVGProps<SVGSVGElement>) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>,
  Award: (props: SVGProps<SVGSVGElement>) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>,
  ChevronDown: (props: SVGProps<SVGSVGElement>) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><polyline points="6 9 12 15 18 9"/></svg>,
  ArrowRight: (props: SVGProps<SVGSVGElement>) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>,
  CheckCircle: (props: SVGProps<SVGSVGElement>) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>,
  Phone: (props: SVGProps<SVGSVGElement>) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>,
  Mail: (props: SVGProps<SVGSVGElement>) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>,
  MapPin: (props: SVGProps<SVGSVGElement>) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>,
  Lock: (props: SVGProps<SVGSVGElement>) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>,
  Zap: (props: SVGProps<SVGSVGElement>) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>,
  Users: (props: SVGProps<SVGSVGElement>) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
  Clock: (props: SVGProps<SVGSVGElement>) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
  BadgeCheck: (props: SVGProps<SVGSVGElement>) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76z"/><polyline points="9 12 11 14 15 10"/></svg>,
  MessageCircle: (props: SVGProps<SVGSVGElement>) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>,
  X: (props: SVGProps<SVGSVGElement>) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
  Menu: (props: SVGProps<SVGSVGElement>) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>,
  Building2: (props: SVGProps<SVGSVGElement>) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><path d="M9 3v18"/><path d="M15 3v18"/><path d="M3 9h18"/><path d="M3 15h18"/></svg>,
  Search: (props: SVGProps<SVGSVGElement>) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
  TrendingUp: (props: SVGProps<SVGSVGElement>) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>
};

/**
 * ─── DATA (Inlined Content) ───
 */
const DATA: SiteData = {
  brand: { name: "Legal", suffix: "Direct", badge: "PROFESSIONAL", logoColor: "var(--gold)" },
  nav: {
    links: [
      { id: "services", label: "Services" },
      { id: "why-us", label: "Why Us" },
      { id: "faq", label: "FAQ" },
      { id: "contact", label: "Contact" }
    ],
    cta: "Start a Consultation"
  },
  hero: {
    pill: "Professional Legal Guidance",
    title: "Legal Services",
    subtitle: "Made",
    highlight: "Simple",
    description: "Professional documentation, compliance, and guidance for every need. No jargon, no heavy claims—just clear paths forward.",
    ctaPrimary: "Get Started",
    ctaSecondary: "View Services",
    trustBar: [
      { icon: "Shield", label: "100% Confidential" },
      { icon: "Clock", label: "Efficient Turnaround" },
      { icon: "CheckCircle", label: "Expert Drafting" }
    ]
  },
  services: {
    label: "Our Expertise",
    title: "Choose who you are.",
    titleGradient: "We’ll guide you through the rest.",
    description: "Select the category that best describes your needs to see how we can assist you.",
    groups: [
      { title: "For Individuals", audience: "Salaried | Families | Property Owners", problems: ["I need to make a Will.", "Property dispute issues.", "Registration or name transfer."], items: ["Will Drafting", "Matrimonial Matters", "Property Registration", "Legal Notices"] },
      { title: "For Businesses", audience: "Startups | Companies | NGOs", problems: ["Stay compliant?", "Contract drafting.", "Trademark protection."], items: ["Company Registration", "Contract Review", "IP Services", "Labour Law"] },
      { title: "For NRIs", audience: "Non-Resident Indians", problems: ["Handle property remotely?", "Inheritance back home.", "Representation."], items: ["Property Management", "Will Execution", "Power of Attorney", "Documentation"] }
    ],
    note: "Clear guidance • Proper documentation • End-to-end support"
  },
  whyUs: {
    label: "Why Choose Us", title: "Calm, simple, and", titleAccent: "human-focused", subtitle: "legal support.", description: "We believe legal services should be accessible and understandable.",
    pills: [ { icon: "Shield", label: "Privacy Focused" }, { icon: "MessageCircle", label: "Simple Language" }, { icon: "BadgeCheck", label: "Proper Ethics" } ],
    benefits: [
      { icon: "Search", title: "Transparency", desc: "No hidden fees." },
      { icon: "Zap", title: "Speed", desc: "Digitized processes." },
      { icon: "Lock", title: "Security", desc: "Bank-grade encryption." },
      { icon: "TrendingUp", title: "Growth", desc: "Safe asset growth." }
    ]
  },
  faq: {
    label: "Common Questions", title: "Everything you", titleAccent: "need to know.",
    items: [
      { q: "Do I need to visit in person?", a: "No, most can be handled remotely." },
      { q: "Are your documents binding?", a: "Yes, they comply with relevant laws." }
    ]
  },
  contact: {
    label: "Get in Touch", title: "Ready to", titleGradient: "start?", titleSuffix: "Talk to us.", description: "We are here to help.",
    items: [ { icon: "Mail", label: "Email", value: "contact@legaldirect.com" }, { icon: "Phone", label: "Call", value: "+91 98765 43210" } ],
    form: { title: "Send a Message", placeholders: { name: "Name", phone: "Phone", email: "Email" }, cta: "Submit" }
  },
  footer: { description: "Professional documentation and guidance.", links: { services: ["Estate Planning", "Compliance", "NRI Property", "Contracting"] }, disclaimer: "© 2026 Legal Direct." }
};

/**
 * ─── COMPONENTS ───
 */

const WaveDivider: FC<{ fill?: string; className?: string; style?: React.CSSProperties }> = ({ fill = 'var(--navy-mid)', className = '', style }) => (
  <div className={`wave-divider ${className}`} style={{ width: '100%', overflow: 'hidden', lineHeight: 0, ...style }}>
    <svg viewBox="0 0 1200 120" preserveAspectRatio="none" style={{ position: 'relative', display: 'block', width: 'calc(100% + 1.3px)', height: '60px' }}>
      <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" style={{ fill }}></path>
    </svg>
  </div>
);

const Nav: FC<{ content: NavData; brand: BrandData }> = ({ content, brand }) => {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <nav className={`nav ${scrolled ? 'scrolled' : ''}`}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div className="nav-logo" style={{ cursor: 'pointer', display: 'flex', alignItems: 'center' }} onClick={() => scrollTo('home')}>
          <span style={{ fontWeight: 800, fontSize: '1.4rem' }}>{brand.name}</span>
          <span style={{ color: 'var(--gold)' }}>{brand.suffix}</span>
        </div>
        <ul className="nav-links" style={{ display: 'flex', gap: '2rem', listStyle: 'none' }}>
          {content.links.map(l => (
            <li key={l.id}><span className="nav-link" onClick={() => scrollTo(l.id)}>{l.label}</span></li>
          ))}
        </ul>
        <button className="btn btn--primary" onClick={() => scrollTo('contact')}>{content.cta}</button>
      </div>
    </nav>
  );
};

const Hero: FC<{ content: HeroData }> = ({ content }) => {
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  return (
    <section className="hero" id="home">
      <div className="hero-glow"></div>
      <div className="container" style={{ textAlign: 'center' }}>
        <div className="reveal visible">
          <div className="pill" style={{ marginBottom: '2rem' }}>
            <Icons.BadgeCheck width="14" style={{ marginRight: '8px' }} /> {content.pill}
          </div>
          <h1>{content.title} {content.subtitle} <span className="gradient-text">{content.highlight}</span></h1>
          <p style={{ maxWidth: '640px', margin: '2rem auto', fontSize: '1.2rem', color: 'var(--text-light)' }}>{content.description}</p>
          <div className="hero-actions">
            <button className="btn btn--primary" onClick={() => scrollTo('contact')}>{content.ctaPrimary} <Icons.ArrowRight width="20" /></button>
            <button className="btn btn--ghost-light" onClick={() => scrollTo('services')}>{content.ctaSecondary}</button>
          </div>
        </div>
        <div className="reveal visible hero-trust-wrap">
          <div className="hero-trust-items">
            {content.trustBar.map((item, i) => {
              const Icon = Icons[item.icon];
              return (
                <div key={i} className="trust-item">
                  <Icon width="20" style={{ color: 'var(--gold)' }} />
                  <span style={{ color: 'var(--text-light)', fontWeight: 600 }}>{item.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

const Services: FC<{ content: ServicesData }> = ({ content }) => (
  <section className="section services-section" id="services">
    <div className="container">
      <div className="reveal visible" style={{ textAlign: 'center', marginBottom: '5rem' }}>
        <div className="pill">{content.label}</div>
        <h2 style={{ color: 'var(--text-dark)' }}>{content.title}<br /><span className="services-title-accent">{content.titleGradient}</span></h2>
        <p>{content.description}</p>
      </div>
      <div className="services-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
        {content.groups.map((group, i) => (
          <div key={i} className="card">
            <h3 style={{ marginBottom: '1rem' }}>{group.title}</h3>
            <p style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--teal)', marginBottom: '1.5rem' }}>{group.audience}</p>
            <ul style={{ listStyle: 'none', display: 'grid', gap: '0.8rem' }}>
              {group.items.map((item, j) => (
                <li key={j} style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', color: 'var(--text-mid)' }}>
                  <Icons.CheckCircle width="16" style={{ color: 'var(--gold)' }} /> {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const WhyUs: FC<{ content: WhyUsData }> = ({ content }) => (
  <section className="section" id="why-us" style={{ background: 'var(--navy-mid)' }}>
    <div className="container">
      <div className="reveal visible">
        <div className="pill" style={{ marginBottom: '1.5rem' }}>{content.label}</div>
        <h2>{content.title} <span style={{ color: 'var(--teal)' }}>{content.titleAccent}</span> {content.subtitle}</h2>
        <p style={{ margin: '2rem 0' }}>{content.description}</p>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
        {content.benefits.map((b, i) => {
          const Icon = Icons[b.icon];
          return (
            <div key={i} className="benefit-card">
              <Icon width="24" style={{ color: 'var(--gold)', marginBottom: '1rem' }} />
              <h3 style={{ fontSize: '1.1rem' }}>{b.title}</h3>
              <p style={{ fontSize: '0.85rem' }}>{b.desc}</p>
            </div>
          );
        })}
      </div>
    </div>
  </section>
);

const FAQ: FC<{ content: FAQData }> = ({ content }) => {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="section faq-section" id="faq">
      <div className="container">
        <h2 style={{ textAlign: 'center', color: 'white', marginBottom: '4rem' }}>{content.title} <span style={{ color: 'var(--gold)' }}>{content.titleAccent}</span></h2>
        <div className="faq-list-wrap" style={{ maxWidth: '800px', margin: '0 auto' }}>
          {content.items.map((item, i) => (
            <div key={i} className="faq-item-card" style={{ marginBottom: '1rem' }}>
              <button className="faq-item-btn" onClick={() => setOpen(open === i ? null : i)}>
                <span style={{ fontWeight: 700 }}>{item.q}</span>
                <Icons.ChevronDown width="20" style={{ transform: open === i ? 'rotate(180deg)' : 'none', transition: '0.3s' }} />
              </button>
              {open === i && <div style={{ padding: '0 2rem 1.5rem', color: 'var(--text-mid)' }}>{item.a}</div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact: FC<{ content: ContactData }> = ({ content }) => (
  <section className="section" id="contact" style={{ background: 'var(--navy-mid)' }}>
    <div className="container">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '5rem' }}>
        <div>
          <h2>{content.title} <span className="gradient-text">{content.titleGradient}</span></h2>
          <p style={{ margin: '2rem 0' }}>{content.description}</p>
          {content.items.map((item, i) => {
             const Icon = Icons[item.icon];
             return (
               <div key={i} className="contact-info-card" style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                 <Icon width="20" style={{ color: 'var(--gold)' }} />
                 <div><p style={{ fontWeight: 600 }}>{item.value}</p></div>
               </div>
             );
          })}
        </div>
        <div className="card">
          <h3>{content.form.title}</h3>
          <form style={{ display: 'grid', gap: '1.2rem', marginTop: '2rem' }}>
            <input style={{ padding: '1rem', borderRadius: '12px', border: '1px solid #ddd' }} placeholder={content.form.placeholders.name} />
            <input style={{ padding: '1rem', borderRadius: '12px', border: '1px solid #ddd' }} placeholder={content.form.placeholders.email} />
            <button className="btn btn--primary">{content.form.cta}</button>
          </form>
        </div>
      </div>
    </div>
  </section>
);

const Footer: FC<{ content: FooterData; brand: BrandData }> = ({ content, brand }) => (
  <footer style={{ background: 'var(--navy)', color: 'white', padding: '5rem 0' }}>
    <div className="container" style={{ textAlign: 'center' }}>
      <div style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '1rem' }}>{brand.name}<span style={{ color: 'var(--gold)' }}>{brand.suffix}</span></div>
      <p style={{ opacity: 0.7, maxWidth: '400px', margin: '0 auto' }}>{content.description}</p>
      <div style={{ marginTop: '2rem', opacity: 0.5, fontSize: '0.8rem' }}>{content.disclaimer}</div>
    </div>
  </footer>
);

/**
 * ─── MAIN COMPONENT ───
 */
export default function LegalServicesSite() {
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="legal-site-root">
      <style>{STYLES}</style>
      <Nav content={DATA.nav} brand={DATA.brand} />
      <Hero content={DATA.hero} />
      <WaveDivider fill="var(--navy-mid)" />
      <Services content={DATA.services} />
      <WaveDivider className="wave-divider--top" fill="var(--white)" style={{ transform: 'rotate(180deg)' }} />
      <WhyUs content={DATA.whyUs} />
      <FAQ content={DATA.faq} />
      <Contact content={DATA.contact} />
      <Footer content={DATA.footer} brand={DATA.brand} />
    </div>
  );
}
