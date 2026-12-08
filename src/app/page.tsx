import Image from "next/image";
import { Header } from "@/components/Header";
import { MotionEnhancements } from "@/components/MotionEnhancements";
import { Footer } from "@/components/Footer";
import { ContactSection } from "@/components/ContactSection";
import { Globe } from "@/components/Globe";
import { Icon } from "@/components/Icons";
import { reasons, services, site } from "@/lib/site";

export default function Home() {
  return <>
    <MotionEnhancements />
    <Header />
    <main id="top">
      <section id="home" className="hero hero-refresh">
        <div className="hero-sheen" aria-hidden="true" />
        <div className="container hero-layout">
          <div className="hero-content">
            <div className="eyebrow eyebrow-light"><span className="eyebrow-line" /> YOUR TRUSTED INDIA-BASED SUPPORT PARTNER</div>
            <h1>Your India,<br /><em>Our Responsibility.</em></h1>
            <p className="hero-subhead">Comprehensive India-Based Support for <strong>Non-Resident Indians Across the World.</strong></p>
            <p className="hero-description">From educational documents and property assistance to banking, loans, tax, shopping and global shipping — your needs in India, coordinated through one trusted partner.</p>
            <div className="hero-actions">
              <a className="button button-gold" href="#services">Explore Our Services <Icon name="arrow" size={18} /></a>
              <a className="hero-secondary hero-contact-link" href="#contact">Contact Us <span aria-hidden="true">↗</span></a>
              <a className="hero-talk-link" href="https://wa.me/916381391163" target="_blank" rel="noopener noreferrer">Talk to Our Team <span aria-hidden="true">↗</span></a>
            </div>
            <div className="hero-proof hero-proof-refresh">
              <div className="hero-proof-item"><span className="hero-proof-number">16+ years</span><span>Experience in customer service and documentation support</span></div>
              <span className="hero-proof-divider" aria-hidden="true" />
              <div className="hero-proof-item"><span className="hero-proof-number">One contact</span><span>Multiple India-based services, coordinated for you</span></div>
            </div>
          </div>
          <div className="hero-art">
            <div className="ens-globe-visual"><Globe /></div>
            <div className="art-caption"><span>FROM BENGALURU TO THE WORLD</span><strong>Connected to home, wherever you live.</strong></div>
          </div>
        </div>
      </section>

      <section id="welcome" className="section welcome-section">
        <div className="container">
          <div className="welcome-section-heading">
            <div>
              <div className="eyebrow">WELCOME TO ETERNAL NRI SERVICE</div>
              <h2>One Platform. Multiple Services.<br /><span className="serif-accent">Complete Support from India.</span></h2>
            </div>
            <p>Managing life in India from abroad can be complicated. We make it easier by bringing the right coordination, guidance and support together.</p>
          </div>
          <div className="welcome-content-grid">
            <div className="welcome-art-panel">
              <Image src="/ens-welcome-family.avif" width={1279} height={720} className="welcome-family-art" alt="Indian family abroad connecting with services in Bengaluru, India, with a globe showing international connections" />
              <div className="welcome-art-note"><span className="welcome-art-pulse" aria-hidden="true" /> India-based support, wherever life takes you.</div>
            </div>
            <div className="welcome-visual-services">
              <a href="#services" className="welcome-visual-card">
                <span className="welcome-card-icon"><Icon name="graduation" size={32} /></span>
                <span className="welcome-card-copy"><strong>Education &amp; Documentation</strong><small>Transcripts, certificates and university coordination.</small></span>
                <span className="welcome-card-arrow" aria-hidden="true">↗</span>
              </a>
              <a href="#services" className="welcome-visual-card">
                <span className="welcome-card-icon"><Icon name="home" size={32} /></span>
                <span className="welcome-card-copy"><strong>Property &amp; Local Assistance</strong><small>Property matters, maintenance and trusted local help.</small></span>
                <span className="welcome-card-arrow" aria-hidden="true">↗</span>
              </a>
              <a href="#services" className="welcome-visual-card">
                <span className="welcome-card-icon"><Icon name="bank" size={32} /></span>
                <span className="welcome-card-copy"><strong>Banking, Loans &amp; Tax</strong><small>Documentation and coordination with relevant professionals.</small></span>
                <span className="welcome-card-arrow" aria-hidden="true">↗</span>
              </a>
              <a href="#services" className="welcome-visual-card">
                <span className="welcome-card-icon"><Icon name="package" size={32} /></span>
                <span className="welcome-card-copy"><strong>Shopping &amp; Global Shipping</strong><small>Personal shopping, packing and international dispatch.</small></span>
                <span className="welcome-card-arrow" aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
          <div className="welcome-closing">
            <span className="welcome-closing-mark" aria-hidden="true">✧</span>
            <p><strong>Your distance should never become a barrier.</strong> Whether you're in the USA, UK, Canada, Australia, UAE or elsewhere, we help you stay connected with what matters in India.</p>
            <a href="#contact">How can we help you? <Icon name="arrow" size={18} /></a>
          </div>
        </div>
      </section>

      <section className="intro-strip" aria-label="Our commitment"><div className="container strip-content"><span>YOUR TRUSTED PARTNER IN INDIA</span><span className="strip-separator"/> <span>CONVENIENCE</span><span className="strip-dot">✦</span><span>CARE</span><span className="strip-dot">✦</span><span>TRUST</span></div></section>

      <section id="about" className="section about-section about-preview-section">
        <div className="container about-preview-grid">
          <div className="about-preview-copy">
            <div className="eyebrow">01 / ABOUT ETERNAL NRI SERVICE</div>
            <h2>Built on experience.<br /><span className="serif-accent">Growing with trust.</span></h2>
            <p className="about-preview-lead">Eternal NRI Service is an initiative of Eternal Group of India, bringing dependable India-based support closer to NRIs worldwide.</p>
            <p>Backed by more than 16 years of experience through Eternal Transcripts, our vision now brings educational documentation, property, banking, financial, shopping and shipping coordination together under one roof.</p>
            <div className="about-preview-proof"><strong>16+ years</strong><span>Of group experience in customer service and documentation support</span></div>
            <a className="text-link" href="/about">Explore Our Story <Icon name="arrow" size={19} /></a>
          </div>
          <a className="about-preview-visual" href="/about" aria-label="Read the Eternal NRI Service story">
            <Image src="/ens-about-team.webp" width={1672} height={941} alt="Illustration of Eternal NRI Service team coordinating support from India to customers around the world" className="about-preview-image" sizes="(max-width: 860px) 100vw, 560px" />
            <span className="about-preview-photo-label">One trusted connection to India <span aria-hidden="true">↗</span></span>
          </a>
        </div>
      </section>

      <section id="services" className="section services-section"><div className="container">
        <div className="section-heading"><div><div className="eyebrow">02 / WHAT WE DO</div><h2>One trusted partner.<br/><span className="serif-accent">Many ways to help.</span></h2></div><p>Practical, India-based assistance for the everyday and important things that matter to NRIs.</p></div>
        <div className="services-grid">{services.map(service => <article key={service.id} className="service-card">
          <div className="service-card-top"><span className="service-icon"><Icon name={service.icon} size={26}/></span><span className="service-number">{service.number} / 07</span></div>
          <h3>{service.title}</h3><p className="service-intro">{service.intro}</p>
          <ul>{service.items.map(item => <li key={item}>{item}</li>)}</ul>
        </article>)}</div>
        <p className="services-note">Services involving banking, taxation, immigration or legal matters are assistance and coordination services, with qualified professionals involved where required.</p>
      </div></section>

      <section id="why-us" className="section why-section"><div className="container why-grid">
        <div><div className="eyebrow eyebrow-light">03 / THE ENS DIFFERENCE</div><h2>India feels closer<br/><span className="serif-accent">with the right support.</span></h2><p>Our purpose is simple: make it easier to manage your India-related needs while you build your life abroad.</p></div>
        <div className="reasons-list">{reasons.map((reason, index) => <div key={reason} className="reason-row"><span className="reason-number">0{index + 1}</span><strong>{reason}</strong><span className="reason-check"><Icon name="check" size={19}/></span></div>)}</div>
      </div></section>

      <ContactSection />
    </main>
    <Footer />
  </>;
}
