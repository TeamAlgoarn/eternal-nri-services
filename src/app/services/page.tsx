import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MotionEnhancements } from "@/components/MotionEnhancements";
import { ServicesOverview } from "@/components/NriServices";

export const metadata: Metadata = {
  title: "Our Services | Comprehensive NRI Assistance in India",
  description: "Explore eight India-based service areas: educational documentation, property assistance, international shopping and shipping, banking, loans, tax, immigration documentation and legal coordination.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Our Services | Eternal NRI Service",
    description: "One trusted partner. Eight ways to help Indians living overseas manage important needs in India.",
    url: "https://www.eternalnriservice.com/services",
  },
};

export default function ServicesPage() {
  return (
    <>
      <MotionEnhancements />
      <Header />
      <main id="top"><ServicesOverview /></main>
      <Footer />
    </>
  );
}
