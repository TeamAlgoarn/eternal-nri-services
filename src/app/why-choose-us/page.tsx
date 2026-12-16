import type { Metadata } from "next";
import Image from "next/image";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MotionEnhancements } from "@/components/MotionEnhancements";
import { Icon } from "@/components/Icons";
import { WhyBenefitCard } from "@/components/WhyChooseUs";
import { WhyServiceNetwork, WhyCoordinationFlow } from "@/components/WhyServiceFlows";
import { whyBenefits, whyPromise } from "@/lib/why-choose-us";

export const metadata: Metadata = {
  title: "Why Choose Eternal NRI Service | Your Trusted Support Partner in India",
  description: "Discover eight reasons to choose Eternal NRI Service, including 16+ years of group experience, transparent communication and coordinated support for Indians overseas.",
  alternates: { canonical: "/why-choose-us" },
  openGraph: {
    title: "Why Choose Eternal NRI Service?",
    description: "Experienced India-based coordination, clear communication and customer-focused assistance for NRIs worldwide.",
    url: "https://www.eternalnriservice.com/why-choose-us",
  },
};

export default function WhyChooseUsPage() {
  return (
    <>
      <MotionEnhancements />
      <Header />
      <main id="top">
        <section className="why-page-hero" aria-labelledby="why-page-heading">
          <div className="container why-page-hero-grid">
            <div className="why-page-intro">
              <div className="eyebrow eyebrow-light">WHY CHOOSE ETERNAL NRI SERVICE?</div>
              <h1 id="why-page-heading">Your Trusted<br /><em>Support Partner</em><br />in India.</h1>
              <p className="why-page-intro-lead">Choosing the right service partner is important, especially when you are managing requirements from another country. You need a team that understands Indian procedures, communicates clearly and helps coordinate the work responsibly.</p>
              <p>At Eternal NRI Service, we focus on making your experience simpler, more convenient and more organised.</p>
              <div className="why-page-hero-actions">
                <a className="button button-gold" href="#why-reasons">Explore 8 Reasons <Icon name="arrow" size={18}/></a>
                <a className="why-page-hero-secondary" href="/#contact">Talk to Our Team ↗</a>
              </div>
            </div>
            <div className="why-page-photo-wrap">
              <Image src="/ens-about-team.webp" width={1672} height={941}
                alt="Conceptual illustration of an India-based support team collaborating with overseas customers and global service connections"
                className="why-page-photo" priority sizes="(max-width: 860px) 100vw, 620px" />
              <div className="why-page-photo-label">
                <span className="why-page-photo-dot" aria-hidden="true" />
                <span>India-based support. Global perspective.</span>
              </div>
            </div>
          </div>
        </section>

        <section className="why-trust-strip" aria-label="Our approach">
          <div className="container why-trust-items">
            <div><strong>16+ years</strong><span>Group experience through Eternal Transcripts</span></div>
            <div><strong>One point of contact</strong><span>Across multiple India-based requirements</span></div>
            <div><strong>People + technology</strong><span>Continuously improving service coordination</span></div>
          </div>
        </section>

        <WhyServiceNetwork />

        <section id="why-reasons" className="section why-reasons-section" aria-labelledby="why-reasons-heading">
          <div className="container">
            <div className="why-reasons-heading">
              <div>
                <div className="eyebrow">OUR DIFFERENCE / 8 REASONS</div>
                <h2 id="why-reasons-heading">Every detail matters.<br /><span className="serif-accent">So does who you trust.</span></h2>
              </div>
              <p>Explore the principles behind our support approach, from experience and personal guidance to clear updates and responsible coordination.</p>
            </div>
            <div className="why-benefits-grid">
              {whyBenefits.map((benefit) => (
                <WhyBenefitCard key={benefit.number} benefit={benefit} />
              ))}
            </div>
          </div>
        </section>

        <WhyCoordinationFlow />

        <section className="why-visual-band" aria-label="Our connection to India">
          <div className="container why-visual-band-inner">
            <div className="why-visual-image-wrap">
              <Image src="/ens-welcome-family.avif" width={1279} height={720}
                alt="Illustration of an Indian family abroad connected with services and support in Bengaluru"
                className="why-visual-image" sizes="(max-width: 860px) 100vw, 540px" />
            </div>
            <div className="why-visual-band-copy">
              <div className="eyebrow">CONNECTED TO WHAT MATTERS</div>
              <h2>Distance changes where you live.<br /><span className="serif-accent">Not what matters to you.</span></h2>
              <p>Our support is built around the everyday realities of Indians overseas: documents, local coordination, personal responsibilities and practical guidance from people based in India.</p>
              <a className="text-link" href="/about">Learn About Our Journey <Icon name="arrow" size={18}/></a>
            </div>
          </div>
        </section>

        <section className="why-promise-section" aria-labelledby="why-promise-heading">
          <div className="container why-promise-grid">
            <div className="why-promise-copy">
              <div className="eyebrow eyebrow-light">OUR PROMISE</div>
              <h2 id="why-promise-heading">Your requirements deserve <em>attention, coordination and care.</em></h2>
              <p>{whyPromise}</p>
              <div className="why-promise-rule" aria-hidden="true" />
              <span className="why-promise-signature">Your India, Our Responsibility.</span>
            </div>
            <div className="why-promise-action">
              <div className="why-promise-action-icon" aria-hidden="true">✧</div>
              <h3>How can we help you in India?</h3>
              <p>Share your requirements with our team, and we'll help you understand the next steps.</p>
              <a className="button button-gold" href="/#contact">Contact Us <Icon name="arrow" size={18}/></a>
              <a className="why-promise-secondary" href="/#services">Explore Our Services ↗</a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
