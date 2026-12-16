"use client";

import { useEffect } from "react";

/**
 * Progressive enhancement for the single-page site.
 *
 * Only off-screen content is animated. Content remains visible when JavaScript
 * is disabled, IntersectionObserver is unavailable, or reduced motion is on.
 * This also avoids hiding content reached by a direct #anchor link.
 */
const selector = [
  ".welcome-section-heading > *",
  ".welcome-art-panel",
  ".welcome-visual-card",
  ".welcome-closing",
  ".about-grid > *",
  ".about-preview-grid > *",
  ".about-page-intro > *",
  ".about-photo-wrap",
  ".about-story-side",
  ".about-story-body > *",
  ".about-section-head > *",
  ".about-journey-card",
  ".about-purpose-card",
  ".about-value-card",
  ".about-page-cta-inner > *",
  ".section-heading > *",
  ".service-card",
  ".ens-svc-home-intro > *",
  ".ens-svc-card",
  ".ens-svc-overview-copy > *",
  ".ens-svc-overview-image",
  ".ens-svc-overview-card",
  ".ens-svc-detail-intro > *",
  ".ens-svc-art",
  ".ens-svc-detail-introduction > *",
  ".ens-svc-detail-checklist",
  ".ens-svc-detail-side-card",
  ".ens-svc-loan-flow li",
  ".services-note",
  ".why-grid > *",
  ".why-preview-intro > *",
  ".why-preview-card",
  ".why-page-intro > *",
  ".why-page-photo-wrap",
  ".why-trust-items > *",
  ".why-reasons-heading > *",
  ".why-benefit-card",
  ".why-network-heading > *",
  ".why-network-person",
  ".why-network-center",
  ".why-network-channel",
  ".why-flow-heading > *",
  ".why-flow-step",
  ".why-visual-band-inner > *",
  ".why-promise-grid > *",
  ".reason-row",
  ".contact-heading",
  ".contact-details",
  ".contact-form-card",
  ".google-business-section",
  ".footer-grid > *",
].join(", ");

export function MotionEnhancements() {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches || !("IntersectionObserver" in window)) return;

    const elements = Array.from(document.querySelectorAll<HTMLElement>(selector));

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const element = entry.target as HTMLElement;
          element.classList.remove("ens-reveal-pending");
          observer.unobserve(element);
        }
      },
      { threshold: 0.06, rootMargin: "0px 0px -4% 0px" },
    );

    for (const element of elements) {
      const bounds = element.getBoundingClientRect();
      // Already visible on initial load? Leave it untouched to prevent flashes.
      if (bounds.top < window.innerHeight + 32) continue;
      element.classList.add("ens-reveal", "ens-reveal-pending");
      observer.observe(element);
    }

    return () => {
      observer.disconnect();
      for (const element of elements) {
        element.classList.remove("ens-reveal", "ens-reveal-pending");
      }
    };
  }, []);

  return null;
}
