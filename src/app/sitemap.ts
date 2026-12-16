import { nriServices } from "@/lib/nri-services";
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.eternalnriservice.com";
  return [
    { url: base, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/about`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/why-choose-us`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/services`, changeFrequency: "monthly", priority: 0.9 },
    ...nriServices.map(service => ({ url: `${base}/services/${service.slug}`, changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
