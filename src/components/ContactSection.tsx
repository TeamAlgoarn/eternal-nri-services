"use client";

import { useState, type FormEvent } from "react";
import { BusinessLocation } from "@/components/BusinessLocation";

const serviceOptions = [
  "Educational Documentation",
  "Property Management",
  "Banking & Financial Assistance",
  "NRI Loan Assistance",
  "Tax Filing & Taxation Assistance",
  "Immigration Documentation",
  "Shopping & International Shipping",
  "Legal Documentation",
  "Other",
];
const contactMethods = ["WhatsApp", "Email", "Phone"] as const;
type FormState = "idle" | "sending" | "success" | "error";
// Disabled by default until email delivery and spam protection are configured.
const enquiryEnabled = process.env.NEXT_PUBLIC_ENQUIRY_FORM_ENABLED === "true";

export function ContactSection() {
  const [status, setStatus] = useState<FormState>("idle");
  const [feedback, setFeedback] = useState("");
  const [resetKey, setResetKey] = useState(0);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    setStatus("sending");
    setFeedback("");
    const payload = Object.fromEntries(new FormData(form).entries());
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data: { message?: string } = await response.json();
      if (!response.ok) throw new Error(data.message || "We could not submit your enquiry.");
      setStatus("success");
      setFeedback("Thank you for contacting Eternal NRI Service. We have received your enquiry. Our team will review your requirements and connect with you to discuss the next steps.");
      setResetKey(key => key + 1);
    } catch (error) {
      setStatus("error");
      setFeedback(error instanceof Error ? error.message : "Unable to send your enquiry. Please contact us by WhatsApp or email.");
    }
  }

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <div className="contact-heading">
          <div className="eyebrow">04 / CONTACT US</div>
          <h2>Let&apos;s Discuss Your <span className="serif-accent">Requirements in India.</span></h2>
          <p>Do you need assistance with educational documentation, property management, banking, loans, tax filing, immigration documentation, shopping or international shipping?</p>
          <p>Our team is ready to understand your requirements and guide you through the next steps. Reach out by phone, WhatsApp, email or our online enquiry form.</p>
        </div>
        <div className="contact-grid">
          <aside className="contact-details">
            <span className="contact-kicker">YOUR INDIA-BASED SUPPORT PARTNER</span>
            <h3>Eternal NRI Service</h3>
            <p className="contact-unit">A Unit of Eternal Group of India</p>
            <p>Wherever you live, our team is here to help you coordinate important requirements back home.</p>
            <div className="contact-item"><span>Phone / WhatsApp</span><a href="tel:+916381391163">+91 6381391163</a></div>
            <div className="contact-item"><span>Email</span><a href="mailto:Eternal.nriservices@gmail.com">Eternal.nriservices@gmail.com</a></div>
            <div className="contact-item"><span>Website</span><a href="https://www.eternalnriservice.com/" target="_blank" rel="noopener noreferrer">www.eternalnriservice.com</a></div>
            <div className="contact-item"><span>Head Office</span><strong>191, 2nd Floor, West of Chord Road, Service Road, Bengaluru, Karnataka 560086, India</strong></div>
            <div className="contact-buttons">
              <a className="button button-gold" href="https://wa.me/916381391163" target="_blank" rel="noopener noreferrer">Chat on WhatsApp ↗</a>
              <a className="contact-mail-link" href="mailto:Eternal.nriservices@gmail.com">Send an email ↗</a>
            </div>
            <div className="contact-globe-art" aria-hidden="true"><div className="contact-globe-ring"/><span>YOUR INDIA, OUR RESPONSIBILITY.</span></div>
          </aside>
          <div className="contact-form-card">
            <div className="eyebrow">TELL US HOW WE CAN HELP</div>
            <h3>Send us your enquiry.</h3>
            <p>Share a few details and our team will get in touch.</p>
            {!enquiryEnabled && <div role="status" className="form-feedback form-error">Our online enquiry form is being prepared. In the meantime, please contact us directly by <a href="mailto:Eternal.nriservices@gmail.com">email</a> or <a href="https://wa.me/916381391163" target="_blank" rel="noopener noreferrer">WhatsApp</a>.</div>}
            {enquiryEnabled && <form key={resetKey} onSubmit={handleSubmit} className="enquiry-form">
              <div className="form-grid">
                <label>Full Name <span aria-hidden="true">*</span><input name="fullName" autoComplete="name" maxLength={120} placeholder="Your full name" required /></label>
                <label>Email Address <span aria-hidden="true">*</span><input type="email" name="email" autoComplete="email" maxLength={254} placeholder="you@example.com" required /></label>
                <label>Country of Residence <span aria-hidden="true">*</span><input name="country" autoComplete="country-name" maxLength={100} placeholder="Country where you live" required /></label>
                <label>Contact Number / WhatsApp <span aria-hidden="true">*</span><input type="tel" name="phone" autoComplete="tel" maxLength={30} placeholder="+1 555 123 4567" required /></label>
                <label className="form-full">Service Required <span aria-hidden="true">*</span><select name="service" defaultValue="" required><option value="" disabled>Select a service</option>{serviceOptions.map(service=><option key={service} value={service}>{service}</option>)}</select></label>
                <label className="form-full">Brief Description of Your Requirement <span aria-hidden="true">*</span><textarea name="message" rows={4} maxLength={3000} placeholder="Tell us what assistance you need..." required /></label>
                <label>Preferred Time to Connect<input name="preferredTime" maxLength={120} placeholder="e.g. Weekdays, 10 AM EST" /></label>
                <label>Preferred Contact Method <span aria-hidden="true">*</span><select name="contactMethod" defaultValue="" required><option value="" disabled>Select method</option>{contactMethods.map(method=><option key={method} value={method}>{method}</option>)}</select></label>
              </div>
              <div className="enquiry-honeypot" aria-hidden="true"><label>Leave this field blank <input name="websiteUrl" tabIndex={-1} autoComplete="off" /></label></div>
              <p className="contact-privacy">We will use your details to respond to this enquiry. Please do not include passwords, bank details or sensitive identity documents.</p>
              <button className="button enquiry-submit" type="submit" disabled={status === "sending"}>{status === "sending" ? "Submitting..." : "Submit Your Enquiry"} <span aria-hidden="true">↗</span></button>
              {feedback && <p role="status" aria-live="polite" className={status==="success"?"form-feedback form-success":"form-feedback form-error"}>{feedback}</p>}
            </form>}
          </div>
        </div>
        <BusinessLocation />
      </div>
    </section>
  );
}
