import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MotionEnhancements } from "@/components/MotionEnhancements";
import { ServiceDetail } from "@/components/NriServices";
import { getNriService, nriServices } from "@/lib/nri-services";

type ServiceRouteProps = { params: Promise<{ slug: string }> };

// Next.js 16 App Router receives dynamic segment params asynchronously.
export const dynamicParams = false;

export function generateStaticParams() {
  return nriServices.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: ServiceRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getNriService(slug);
  if (!service) return { title: "Service Not Found | Eternal NRI Service" };
  const url = `https://www.eternalnriservice.com/services/${service.slug}`;
  return {
    title: `${service.title} | Eternal NRI Service`,
    description: service.tagline + " Explore India-based assistance, documentation and coordination available to NRIs worldwide.",
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: { title: service.title, description: service.tagline, url },
  };
}

export default async function ServiceDetailPage({ params }: ServiceRouteProps) {
  const { slug } = await params;
  const service = getNriService(slug);
  if (!service) notFound();

  return (
    <>
      <MotionEnhancements />
      <Header />
      <main id="top"><ServiceDetail service={service} /></main>
      <Footer />
    </>
  );
}
