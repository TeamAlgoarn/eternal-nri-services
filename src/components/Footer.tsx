import Image from "next/image";

const serviceLinks = [
  "Educational Documentation",
  "Property Management Assistance",
  "Shopping & International Shipping",
  "Banking & Financial Assistance",
  "NRI Loan Assistance",
  "Tax Filing Assistance",
  "Immigration & Credential Evaluation",
  "Legal Documentation Assistance",
];
const quickLinks = [
  { label: "Home", href: "/#home" },
  { label: "About Us", href: "/about" },
  { label: "Why Choose Us", href: "/why-choose-us" },
  { label: "Our Services", href: "/#services" },
  { label: "Contact Us", href: "/#contact" },
];

export function Footer() {
  return (
    <footer className="footer" aria-label="Site footer">
      <div className="container footer-grid">
        <div className="footer-company">
          <a className="footer-logo-link" href="/#home" aria-label="Eternal NRI Service — back to home"><span className="footer-logo-frame"><Image src="/ens-logo.jpeg" alt="Eternal NRI Services official logo" width={2600} height={1600} className="footer-logo-image" sizes="(max-width: 580px) 240px, 265px" /></span></a>
          <p className="footer-group">A Unit of Eternal Group of India</p>
          <p className="footer-description">Your trusted India-based support partner for comprehensive NRI services.</p>
          <strong className="footer-tagline">Your India, Our Responsibility.</strong>
        </div>
        <div className="footer-column">
          <h2>Our Services</h2>
          <ul>{serviceLinks.map(label => <li key={label}><a href="/#services">{label}</a></li>)}</ul>
        </div>
        <nav className="footer-column" aria-label="Footer navigation">
          <h2>Quick Links</h2>
          <ul>
            {quickLinks.map(item => <li key={item.label}><a href={item.href}>{item.label}</a></li>)}
            <li><span className="footer-pending" title="Gallery is not yet available">Gallery <small>(Coming soon)</small></span></li>
            <li><span className="footer-pending" title="Privacy Policy is awaiting approved legal content">Privacy Policy <small>(Pending)</small></span></li>
            <li><span className="footer-pending" title="Terms and Conditions are awaiting approved legal content">Terms &amp; Conditions <small>(Pending)</small></span></li>
          </ul>
        </nav>
        <div className="footer-column footer-contact">
          <h2>Contact</h2>
          <div className="footer-contact-item"><span>Phone / WhatsApp</span><a href="tel:+916381391163">+91 6381391163</a></div>
          <div className="footer-contact-item"><span>Email</span><a href="mailto:Eternal.nriservices@gmail.com">Eternal.nriservices@gmail.com</a></div>
          <div className="footer-contact-item"><span>Website</span><a href="https://www.eternalnriservice.com/" target="_blank" rel="noopener noreferrer">www.eternalnriservice.com</a></div>
          <div className="footer-contact-item"><span>Head Office</span><address>191, 2nd Floor, West of Chord Road, Service Road, Bengaluru, Karnataka 560086, India</address></div>
          <a className="footer-whatsapp" href="https://wa.me/916381391163" target="_blank" rel="noopener noreferrer">Connect on WhatsApp ↗</a>
        </div>
      </div>
      <div className="container footer-bottom footer-bottom-enhanced">
        <span>© {new Date().getFullYear()} Eternal NRI Service – A Unit of Eternal Group of India. All Rights Reserved.</span>
        <a href="#top" className="back-top">Back to top ↑</a>
      </div>
    </footer>
  );
}
