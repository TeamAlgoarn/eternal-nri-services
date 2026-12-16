import Image from "next/image";
import { Icon } from "@/components/Icons";
import { type NriService, nriServices } from "@/lib/nri-services";

export function ServiceArtwork({ service, compact = false }: { service: NriService; compact?: boolean }) {
  return (
    <div className={compact ? "ens-svc-art ens-svc-art-compact" : "ens-svc-art"} aria-label={`Illustration of ${service.title}: ${service.labels.join(", ")}`} role="img">
      <span className="ens-svc-art-ring ens-svc-art-ring-outer" aria-hidden="true" />
      <span className="ens-svc-art-ring ens-svc-art-ring-inner" aria-hidden="true" />
      <span className="ens-svc-art-center" aria-hidden="true"><Icon name={service.icon} size={compact ? 44 : 70} /></span>
      <span className="ens-svc-art-chip ens-svc-art-chip-one" aria-hidden="true">{service.labels[0]}</span>
      <span className="ens-svc-art-chip ens-svc-art-chip-two" aria-hidden="true">{service.labels[1]}</span>
      <span className="ens-svc-art-chip ens-svc-art-chip-three" aria-hidden="true">{service.labels[2]}</span>
    </div>
  );
}

export function ServiceCard({ service }: { service: NriService }) {
  return (
    <article className="ens-svc-card">
      <a className="ens-svc-card-link" href={`/services/${service.slug}`} aria-label={`Explore ${service.title}`}>
        <div className="ens-svc-card-header">
          <span className="ens-svc-card-icon"><Icon name={service.icon} size={34} /></span>
          <span className="ens-svc-card-index">{service.number} / 08</span>
        </div>
        <div className="ens-svc-card-body">
          <h3>{service.title}</h3>
          <p>{service.tagline}</p>
          <span className="ens-svc-card-cta">Explore this service <Icon name="arrow" size={18} /></span>
        </div>
      </a>
    </article>
  );
}

export function ServicesHomePreview() {
  return (
    <section className="section services-section ens-svc-home" id="services" aria-labelledby="ens-svc-home-heading">
      <div className="container">
        <div className="ens-svc-home-intro">
          <div>
            <div className="eyebrow">02 / WHAT WE DO</div>
            <h2 id="ens-svc-home-heading">One trusted partner.<br /><span className="serif-accent">Eight ways to help.</span></h2>
          </div>
          <p>From university documents and property coordination to international shipping and tax-related guidance, find practical support for your requirements back home.</p>
        </div>
        <div className="ens-svc-home-grid">
          {nriServices.map((service) => <ServiceCard key={service.slug} service={service} />)}
        </div>
        <div className="ens-svc-home-footer">
          <p>Banking, lending, tax, legal and immigration matters are supported through coordination with relevant authorised professionals or institutions where required.</p>
          <a className="ens-svc-outline-link" href="/services">View All Services <Icon name="arrow" size={18} /></a>
        </div>
      </div>
    </section>
  );
}

export function ServicesOverview() {
  return (
    <>
      <section className="ens-svc-overview-hero" aria-labelledby="ens-svc-overview-heading">
        <div className="container ens-svc-overview-grid">
          <div className="ens-svc-overview-copy">
            <div className="eyebrow eyebrow-light">OUR SERVICES / ETERNAL NRI SERVICE</div>
            <h1 id="ens-svc-overview-heading">Comprehensive NRI Services.<br /><em>All in One Place.</em></h1>
            <p>Whether you need help with personal responsibilities, educational documentation, property matters, financial coordination or international shipping, Eternal NRI Service is here to help.</p>
            <a className="button button-gold" href="#explore-services">Explore Our Services <Icon name="arrow" size={18}/></a>
          </div>
          <div className="ens-svc-overview-image">
            <Image src="/ens-welcome-family.avif" width={1279} height={720} alt="Illustration of an Indian family overseas connected with trusted services in India" priority sizes="(max-width: 880px) 100vw, 560px"/>
            <span>One contact. Multiple India-based services.</span>
          </div>
        </div>
      </section>
      <section className="section ens-svc-overview-list" id="explore-services" aria-labelledby="ens-svc-all-heading">
        <div className="container">
          <div className="ens-svc-overview-heading">
            <div className="eyebrow">FIND THE RIGHT SUPPORT</div>
            <h2 id="ens-svc-all-heading">What can we help you with?</h2>
            <p>Explore our eight service areas and the specific kinds of assistance available.</p>
          </div>
          <div className="ens-svc-overview-cards">
            {nriServices.map((service) => (
              <article key={service.slug} className="ens-svc-overview-card">
                <div className="ens-svc-overview-icon"><Icon name={service.icon} size={35}/></div>
                <span className="ens-svc-card-index">{service.number} / 08</span>
                <h3>{service.title}</h3>
                <p>{service.tagline}</p>
                <ul>{service.items.slice(0,3).map(item=><li key={item}>{item}</li>)}</ul>
                <a href={`/services/${service.slug}`}>Explore Services <Icon name="arrow" size={17}/></a>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="ens-svc-overview-cta">
        <div className="container ens-svc-overview-cta-inner">
          <div>
            <div className="eyebrow eyebrow-light">YOUR INDIA, OUR RESPONSIBILITY.</div>
            <h2>Not sure which service you need?</h2>
            <p>Share your requirement with our India-based team and discuss suitable next steps.</p>
          </div>
          <a className="button button-gold" href="/#contact">Contact Our Team <Icon name="arrow" size={18}/></a>
        </div>
      </section>
    </>
  );
}

export function ServiceDetail({ service }: { service: NriService }) {
  const next = nriServices[Number(service.number) % nriServices.length] ?? nriServices[0];
  return (
    <>
      <section className="ens-svc-detail-hero">
        <div className="container ens-svc-detail-hero-grid">
          <div className="ens-svc-detail-intro">
            <nav className="ens-svc-breadcrumb" aria-label="Breadcrumb">
              <a href="/">Home</a><span aria-hidden="true">/</span><a href="/services">Our Services</a><span aria-hidden="true">/</span><span>{service.title}</span>
            </nav>
            <div className="eyebrow eyebrow-light">SERVICE {service.number} / 08</div>
            <h1>{service.title}</h1>
            <p className="ens-svc-detail-tagline">{service.tagline}</p>
            <a className="button button-gold" href="/#contact">Discuss Your Requirement <Icon name="arrow" size={18}/></a>
          </div>
          <ServiceArtwork service={service}/>
        </div>
      </section>
      <section className="section ens-svc-detail-main" aria-labelledby="ens-svc-help-title">
        <div className="container ens-svc-detail-grid">
          <div className="ens-svc-detail-content">
            <div className="ens-svc-detail-introduction">
              <div className="eyebrow">INDIA-BASED ASSISTANCE</div>
              <h2>Support shaped around<br/><span className="serif-accent">your requirements.</span></h2>
              {service.intro.map(paragraph=><p key={paragraph}>{paragraph}</p>)}
            </div>
            <div className="ens-svc-detail-checklist">
              <div className="eyebrow">HOW WE CAN HELP</div>
              <h2 id="ens-svc-help-title">{service.slug === "educational-documentation" || service.slug === "shopping-international-shipping" ? "Our services include" : service.slug === "tax-filing-taxation" ? "Our support may include" : "Our assistance may include"}</h2>
              <ul>{service.items.map(item=><li key={item}><span className="ens-svc-check-icon"><Icon name="check" size={17}/></span><span>{item}</span></li>)}</ul>
            </div>
            {service.supportText && <p className="ens-svc-detail-support">{service.supportText}</p>}
            {service.conclusion && <div className="ens-svc-detail-quote">{service.conclusion}</div>}
            {service.flow && <ServiceLoanFlow steps={service.flow}/>}
            {service.note && <aside className="ens-svc-detail-note"><strong>Important information</strong><p>{service.note}</p></aside>}
          </div>
          <aside className="ens-svc-detail-side" aria-label="Contact and other services">
            <div className="ens-svc-detail-side-card">
              <span className="ens-svc-detail-side-icon"><Icon name="globe" size={32}/></span>
              <h3>We are here in India to help.</h3>
              <p>Tell us what you need and discuss the requirements, documentation and next steps with our team.</p>
              <a className="ens-svc-detail-wa" href="https://wa.me/916381391163" target="_blank" rel="noopener noreferrer">Chat on WhatsApp <Icon name="arrow" size={17}/></a>
              <a className="ens-svc-detail-email" href="mailto:Eternal.nriservices@gmail.com">Send an Email ↗</a>
            </div>
            <div className="ens-svc-detail-related">
              <span className="eyebrow">CONTINUE EXPLORING</span>
              <a href={`/services/${next.slug}`}><span>{next.title}</span><Icon name="arrow" size={18}/></a>
              <a href="/services"><span>View all eight services</span><Icon name="arrow" size={18}/></a>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

function ServiceLoanFlow({ steps }: { steps: readonly { title: string; description: string }[] }) {
  return (
    <section className="ens-svc-loan-flow" aria-labelledby="ens-svc-loan-flow-heading">
      <div className="eyebrow">OUR LOAN-ASSISTANCE PROCESS</div>
      <h2 id="ens-svc-loan-flow-heading">How Our Loan Assistance Works</h2>
      <ol>{steps.map((step,index)=>(
        <li key={step.title}>
          <span className="ens-svc-loan-number">{String(index+1).padStart(2,"0")}</span>
          <div><h3>{step.title}</h3><p>{step.description}</p></div>
        </li>
      ))}</ol>
    </section>
  );
}
