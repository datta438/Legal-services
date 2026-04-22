import { useScrollReveal, Nav, Hero, Services, WhyUs, FAQ, Contact, Footer, WaveDivider } from './tier-1'
import data from './tier-3.json'

export function Layout() {
  useScrollReveal()

  return (
    <main>
      <Nav content={data.nav} brand={data.brand} />
      <Hero content={data.hero} />
      <WaveDivider fill="var(--navy-mid)" />
      
      <Services content={data.services} />
      
      <WaveDivider className="wave-divider--top" fill="var(--white)" />
      <WhyUs content={data.whyUs} />
      
      <WaveDivider className="wave-divider--top" fill="var(--navy-mid)" />
      <FAQ content={data.faq} />
      
      <WaveDivider className="wave-divider--top" fill="var(--white)" />
      <Contact content={data.contact} />
      
      <Footer content={data.footer} brand={data.brand} />
    </main>
  )
}
