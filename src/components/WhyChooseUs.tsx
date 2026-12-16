import type { ReactNode } from "react";
import { whyBenefits, type WhyBenefit, type WhyIconName } from "@/lib/why-choose-us";
import { Icon } from "@/components/Icons";

const artwork: Record<WhyIconName, ReactNode> = {
  experience: (
    <><circle cx="24" cy="24" r="17" /><path d="M24 13v12l8 5" /><path d="M14 8l4-3M34 8l-4-3" /></>
  ),
  services: (
    <><rect x="5" y="6" width="16" height="16" rx="3" /><rect x="27" y="6" width="16" height="16" rx="3" /><rect x="5" y="28" width="16" height="16" rx="3" /><rect x="27" y="28" width="16" height="16" rx="3" /><path d="M13 14h1M35 14h1M13 36h1M35 36h1" /></>
  ),
  coordination: (
    <><path d="M24 44s-14-13.1-14-25a14 14 0 1 1 28 0C38 30.9 24 44 24 44Z" /><circle cx="24" cy="19" r="5.3" /><path d="M3 43l7-4M45 43l-7-4" /></>
  ),
  support: (
    <><path d="M7 27v-4a17 17 0 0 1 34 0v4" /><rect x="5" y="24" width="8" height="14" rx="3" /><rect x="35" y="24" width="8" height="14" rx="3" /><path d="M38 38c-1 7-7 8-14 8h-4" /><rect x="14" y="43" width="9" height="4" rx="2" /></>
  ),
  transparency: (
    <><path d="M11 4h20l6 6v34H11z" /><path d="M31 4v8h6M17 21h14M17 27h14" /><path d="m18 35 4 4 8-9" /></>
  ),
  assistance: (
    <><circle cx="8" cy="24" r="4" /><circle cx="24" cy="9" r="4" /><circle cx="40" cy="24" r="4" /><circle cx="24" cy="40" r="4" /><path d="m11 21 10-9m6 0 10 9m0 6-10 10m-6 0L11 27" /></>
  ),
  technology: (
    <><rect x="5" y="7" width="38" height="27" rx="3" /><path d="M17 41h14M24 34v7M12 27l7-7 5 4 10-11" /><path d="M31 13h3v4" /></>
  ),
  customers: (
    <><path d="M24 41 7.5 25a10 10 0 0 1 14-14L24 14l2.5-3a10 10 0 0 1 14 14Z" /><path d="M16 29h8l4-5 4 3h7" /></>
  ),
};

export function WhyIcon({ name, size = 42 }: { name: WhyIconName; size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {artwork[name]}
    </svg>
  );
}

export function WhyBenefitCard({ benefit }: { benefit: WhyBenefit }) {
  return (
    <article className="why-benefit-card">
      <div className="why-benefit-top">
        <span className="why-benefit-icon"><WhyIcon name={benefit.icon} size={37}/></span>
        <span className="why-benefit-number" aria-label={`Reason ${benefit.number}`}>{benefit.number} / 08</span>
      </div>
      <div className="why-benefit-copy">
        <span className="why-benefit-label">{benefit.label}</span>
        <h3>{benefit.title}</h3>
        <p>{benefit.description}</p>
      </div>
    </article>
  );
}

const previewReasons = [whyBenefits[0], whyBenefits[1], whyBenefits[2], whyBenefits[4]];

export function WhyChoosePreview() {
  return (
    <section className="section why-section why-preview-section" id="why-us" aria-labelledby="why-preview-heading">
      <div className="container why-preview-grid">
        <div className="why-preview-intro">
          <div className="eyebrow eyebrow-light">03 / THE ETERNAL NRI DIFFERENCE</div>
          <h2 id="why-preview-heading">Your Trusted Support<br /><span className="serif-accent">Partner in India.</span></h2>
          <p>Choosing the right partner matters when managing requirements from another country. We combine group experience, India-based coordination and clear communication to make the process more convenient.</p>
          <div className="why-preview-highlight">
            <span className="why-preview-highlight-number">16<span>+</span></span>
            <span>years of experience through Eternal Transcripts in documentation assistance and customer service</span>
          </div>
          <a href="/why-choose-us" className="why-preview-link">
            Discover Why Choose Us <Icon name="arrow" size={19} />
          </a>
        </div>
        <div className="why-preview-cards">
          {previewReasons.map((reason) => (
            <a key={reason.number} href="/why-choose-us" className="why-preview-card">
              <div className="why-preview-card-header">
                <span className="why-preview-card-icon"><WhyIcon name={reason.icon} size={29} /></span>
                <span className="why-preview-card-number">{reason.number} / 08</span>
              </div>
              <h3>{reason.title}</h3>
              <p>{reason.short}</p>
              <span className="why-preview-card-arrow" aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
