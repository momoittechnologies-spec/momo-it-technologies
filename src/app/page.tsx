import React from "react";
import { preload } from "react-dom";
import HeroSection from "@/components/home/HeroSection";
import TrustStrip from "@/components/home/TrustStrip";
import ServicesGrid from "@/components/home/ServicesGrid";
import FlagshipShowcase from "@/components/home/FlagshipShowcase";
import ProcessSection from "@/components/home/ProcessSection";
import TechEcosystem from "@/components/home/TechEcosystem";
import IndustriesServed from "@/components/home/IndustriesServed";
import AgencyComparison from "@/components/home/AgencyComparison";
import ReviewsSection from "@/components/home/ReviewsSection";
import HomeFaq from "@/components/home/HomeFaq";
import ServiceRegions from "@/components/home/ServiceRegions";
import CtaBanner from "@/components/home/CtaBanner";

export default function HomePage() {
  preload("/hero/slider/slide-1-software-engineering.webp", {
    as: "image",
    type: "image/webp",
    fetchPriority: "high",
  });

  return (
    <>
      {/* 1. Full-Bleed Photographic Hero Slider */}
      <HeroSection />

      {/* 2. Architectural Credentials Ledger & Monochrome Stack Strip */}
      <TrustStrip />

      {/* 3. Sticky Editorial Capabilities (01) */}
      <ServicesGrid />

      {/* 4. Dark Midnight Production Work & In-House SaaS (02) */}
      <FlagshipShowcase />

      {/* 5. Horizontal Delivery Timeline (03) */}
      <ProcessSection />

      {/* 6. Interactive Split-Pane Technology Stack Explorer (04) */}
      <TechEcosystem />

      {/* 7. Domain Directory Matrix (05) */}
      <IndustriesServed />

      {/* 8. Engineering Standard Comparison Ledger (06) */}
      <AgencyComparison />

      {/* 9. Verified Client & Learner Testimonials (07) */}
      <ReviewsSection />

      {/* 10. Asymmetric Split FAQ + Schema (08) */}
      <HomeFaq />

      {/* 11. Regional & Global Delivery Presence */}
      <ServiceRegions />

      {/* 12. Executive Closing Call to Action */}
      <CtaBanner />
    </>
  );
}
