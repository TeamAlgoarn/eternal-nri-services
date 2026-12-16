import { WhyIcon } from "@/components/WhyChooseUs";
import type { WhyIconName } from "@/lib/why-choose-us";
import { Icon } from "@/components/Icons";

const destinations: Array<{ icon: "graduation" | "home" | "bank" | "package"; label: string }> = [
  { icon: "graduation", label: "Educational documentation" },
  { icon: "home", label: "Property & local services" },
  { icon: "bank", label: "Banking, loans & tax coordination" },
  { icon: "package", label: "Shopping & international shipping" },
];

const steps: Array<{ number: string; icon: WhyIconName; heading: string; description: string }> = [
  {
    number: "01",
    icon: "customers",
    heading: "Share your requirement",
    description: "Tell our India-based team what you need through phone, WhatsApp or email.",
  },
  {
    number: "02",
    icon: "support",
    heading: "Discuss the next steps",
    description: "We help clarify relevant procedures, document requirements, charges and timelines.",
  },
  {
    number: "03",
    icon: "coordination",
    heading: "Coordinate in India",
    description: "Where applicable, we work with relevant institutions, professionals or service partners.",
  },
  {
    number: "04",
    icon: "transparency",
    heading: "Stay informed",
    description: "We communicate important progress and help confirm the outcome of the service.",
  },
];

export function WhyServiceNetwork() {
  return (
    <section className="why-network-section" aria-labelledby="why-network-heading">
      <div className="container">
        <div className="why-network-heading">
          <div>
            <div className="eyebrow">A SINGLE POINT OF CONTACT</div>
            <h2 id="why-network-heading">One conversation.<br /><span className="serif-accent">Connected support in India.</span></h2>
          </div>
          <p>Rather than searching for separate contacts for every requirement, start with our team. We help identify and coordinate the appropriate next steps.</p>
        </div>
        <div className="why-network-visual" role="group" aria-label="How Eternal NRI Service connects an overseas customer with relevant services in India">
          <div className="why-network-person">
            <span className="why-network-symbol"><WhyIcon name="customers" size={47}/></span>
            <span className="why-network-kicker">START HERE</span>
            <strong>NRI customer abroad</strong>
            <p>A question, a task or an important requirement in India.</p>
          </div>
          <div className="why-network-connector" aria-hidden="true"><span>Reach out</span><i /></div>
          <div className="why-network-center">
            <span className="why-network-center-icon"><WhyIcon name="support" size={41}/></span>
            <small>YOUR INDIA-BASED TEAM</small>
            <strong>Eternal NRI Service</strong>
            <p>A single contact for guidance and coordination.</p>
          </div>
          <div className="why-network-connector" aria-hidden="true"><span>Coordinate</span><i /></div>
          <div className="why-network-channels">
            {destinations.map((destination) => (
              <div className="why-network-channel" key={destination.label}>
                <span className="why-network-channel-icon"><Icon name={destination.icon} size={25}/></span>
                <strong>{destination.label}</strong>
              </div>
            ))}
          </div>
        </div>
        <p className="why-network-disclaimer">Illustrative service-coordination model. Actual services, external parties and required authorisations depend on each customer's request.</p>
      </div>
    </section>
  );
}

export function WhyCoordinationFlow() {
  return (
    <section className="why-flow-section" aria-labelledby="why-flow-heading">
      <div className="container">
        <div className="why-flow-heading">
          <div className="eyebrow">HOW OUR SUPPORT COMES TOGETHER</div>
          <h2 id="why-flow-heading">From a conversation<br /><span className="serif-accent">to coordinated action.</span></h2>
          <p>A simple illustration of how our team can assist, depending on your service and the procedures involved.</p>
        </div>
        <ol className="why-flow-steps">
          {steps.map((step) => (
            <li className="why-flow-step" key={step.number}>
              <div className="why-flow-step-top">
                <span className="why-flow-icon"><WhyIcon name={step.icon} size={36}/></span>
                <span className="why-flow-step-number">{step.number} / 04</span>
              </div>
              <h3>{step.heading}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
        <p className="why-flow-footnote">Timelines and required steps vary by service. Institutional decisions and professional approvals remain with the relevant organisations.</p>
      </div>
    </section>
  );
}
