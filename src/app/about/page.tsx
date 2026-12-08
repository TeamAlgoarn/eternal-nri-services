import type { Metadata } from "next";
import Image from "next/image";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MotionEnhancements } from "@/components/MotionEnhancements";
import { Icon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "About Us | Eternal NRI Service",
  description: "Discover the experience, mission, vision and values behind Eternal NRI Service — a unit of Eternal Group of India supporting Indians around the world.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Eternal NRI Service | Built on Experience, Growing with Trust",
    description: "More than 16 years of group experience in documentation assistance and customer coordination, now supporting a wider range of NRI needs.",
    url: "https://www.eternalnriservice.com/about",
  },
};

const journey = [
  {
    number: "01",
    title: "More than 16 Years of Experience",
    description: "Our foundation comes from years of handling educational documentation, customer requirements and institutional coordination.",
  },
  {
    number: "02",
    title: "Expanding Our Services",
    description: "We identified the growing need for reliable India-based support among NRIs and expanded our service vision beyond educational documentation.",
  },
  {
    number: "03",
    title: "Building a Connected Group",
    description: "Through Eternal Group of India, we bring together specialised services under three business verticals.",
  },
  {
    number: "04",
    title: "A Global Support Vision",
    description: "We are focused on making India-based services accessible and convenient for customers regardless of where they live.",
  },
] as const;

const values = [
  { number: "01", title: "Trust", description: "We believe in building long-term relationships through responsible service." },
  { number: "02", title: "Transparency", description: "We communicate procedures, requirements and applicable charges clearly." },
  { number: "03", title: "Convenience", description: "We simplify processes that may otherwise require multiple visits and follow-ups." },
  { number: "04", title: "Commitment", description: "We take responsibility for coordinating the services entrusted to us." },
  { number: "05", title: "Confidentiality", description: "We respect the privacy and security of customer information." },
  { number: "06", title: "Continuous Improvement", description: "We use technology and automation to improve customer experience." },
] as const;

export default function AboutPage() {
  return (
    <>
      <MotionEnhancements />
      <Header />
      <main id="top">
        <section className="about-page-hero">
          <div className="container">
            <div className="about-page-intro">
              <div className="eyebrow eyebrow-light">ABOUT ETERNAL NRI SERVICE</div>
              <h1>Built on Experience.<br /><em>Growing with Trust.</em></h1>
              <p>Your India-based support partner — bringing together experience, people and services to help NRIs feel closer to home.</p>
              <a className="about-page-hero-link" href="/#contact">Talk to Our Team <Icon name="arrow" size={18} /></a>
            </div>
            <div className="about-photo-wrap">
              <Image
                src="/ens-about-team.webp"
                width={1672}
                height={941}
                alt="Illustration of a professional Eternal NRI support team collaborating with global connections to India and NRI service categories"
                className="about-photo"
                priority
                sizes="(max-width: 860px) 100vw, 1180px"
              />
              <div className="about-photo-caption">One connection to India. Many ways to help.</div>
            </div>
          </div>
        </section>

        <section className="section about-story-section" aria-labelledby="our-story">
          <div className="container about-story-layout">
            <div className="about-story-side">
              <div className="eyebrow">01 / OUR STORY</div>
              <h2 id="our-story">Rooted in experience.<br /><span className="serif-accent">Driven by care.</span></h2>
              <div className="about-story-stat">
                <strong>16+</strong><span>years of experience through Eternal Transcripts</span>
              </div>
            </div>
            <div className="about-story-body">
              <p className="about-story-lead">Eternal NRI Service is an initiative of Eternal Group of India (EGI), established with a vision to provide comprehensive support to Indians living overseas.</p>
              <p>Our journey is backed by more than 16 years of experience in educational documentation assistance, university coordination and customer service through our established business operations under Eternal Transcripts.</p>
              <p>Over the years, we have gained practical experience in understanding Indian university procedures, documentation requirements, institutional coordination and the challenges faced by customers living outside India.</p>
              <p>During this journey, we recognised that the needs of NRIs go far beyond educational documentation. They often require reliable assistance with property matters, banking, financial coordination, tax-related requirements, shopping, shipping and other responsibilities in India.</p>
              <p>This understanding led to the development of Eternal NRI Service. Our objective is to bring these different requirements together under one platform, giving NRIs a dependable team in India that they can approach whenever they need assistance.</p>
              <p>With the support of our associated business verticals, Eternal Transcripts and Eternal Global Express, we are building a comprehensive service network to support customers across multiple requirements.</p>
              <blockquote className="about-story-promise">We are not just providing individual services. We are building a long-term support relationship with Indians living around the world.</blockquote>
            </div>
          </div>
        </section>

        <section className="section about-journey-section" aria-labelledby="our-journey">
          <div className="container">
            <div className="about-section-head">
              <div><div className="eyebrow">02 / OUR JOURNEY</div><h2 id="our-journey">From trusted foundations<br /><span className="serif-accent">to global support.</span></h2></div>
              <p>A journey shaped by real customer needs, careful coordination and a growing network of specialised services.</p>
            </div>
            <ol className="about-journey-grid">
              {journey.map((item) => (
                <li key={item.number} className="about-journey-card">
                  <span className="about-journey-number">{item.number}</span>
                  <span className="about-journey-line" aria-hidden="true" />
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section about-purpose-section" aria-labelledby="our-purpose">
          <div className="container">
            <div className="eyebrow eyebrow-light">03 / OUR PURPOSE</div>
            <h2 id="our-purpose">One purpose. <span className="serif-accent">One trusted connection.</span></h2>
            <div className="about-purpose-grid">
              <article className="about-purpose-card">
                <span className="about-purpose-label">OUR MISSION</span>
                <h3>Simplifying life, wherever you live.</h3>
                <p>To simplify the lives of NRIs by providing dependable, accessible and coordinated services for their personal, professional and family-related requirements in India.</p>
              </article>
              <article className="about-purpose-card">
                <span className="about-purpose-label">OUR VISION</span>
                <h3>Making India feel within reach.</h3>
                <p>To become a trusted and recognised one-stop service partner for NRIs worldwide, supported by technology, experienced teams and a strong network of service partners across India.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="section about-values-section" aria-labelledby="our-values">
          <div className="container">
            <div className="about-section-head">
              <div><div className="eyebrow">04 / OUR VALUES</div><h2 id="our-values">What guides <span className="serif-accent">every interaction.</span></h2></div>
              <p>Six principles that shape how we serve, communicate and support our customers.</p>
            </div>
            <div className="about-values-grid">
              {values.map((value) => (
                <article className="about-value-card" key={value.number}>
                  <span className="about-value-number">{value.number}</span>
                  <span className="about-value-symbol" aria-hidden="true"><Icon name="check" size={22} /></span>
                  <h3>{value.title}</h3>
                  <p>{value.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="about-page-cta">
          <div className="container about-page-cta-inner">
            <div>
              <div className="eyebrow eyebrow-light">YOUR INDIA, OUR RESPONSIBILITY.</div>
              <h2>Far from India.<br /><em>Never far from support.</em></h2>
              <p>Tell us what you need in India. We'll help you understand the right next steps.</p>
            </div>
            <div className="about-page-cta-actions">
              <a className="button button-gold" href="/#contact">Contact Our Team <Icon name="arrow" size={18} /></a>
              <a className="about-page-cta-secondary" href="/#services">Explore Services ↗</a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
