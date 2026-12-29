import { ProjectShowcase } from "@/components/home/ProjectShowcase";
import React from "react";
import { Hero } from "@/components/home/Hero";
import { NewlyLaunchedSection } from "@/components/home/NewlyLaunchedSection";
import { LegacySection } from "@/components/home/LegacySection";
import { CustomerTestimonials } from "@/components/home/CustomerTestimonials";
import { JournalSection } from "@/components/home/JournalSection";
import { PropertyDirectory } from "@/components/home/PropertyDirectory";

export const metadata = {
  title: "StepsStone Promoters | Apartments and Plots in Chennai",
  description:
    "StepsStone Promoters — Apartments and Plots planned with care and comfort. Explore ongoing luxury apartments, ECR villa plots, and Aalam senior living in Chennai.",
};

export default function HomePage() {
  return (
    <main className="flex-1 w-full bg-black text-white overflow-x-clip">
      {/* 1. Full-screen hero video and navigation header */}
      <Hero videoSrc="/hero-video.mp4" />

      {/* 2. A Legacy Built on Vision (with Company Statistics and Awards & Accolades) */}
      <LegacySection />

      {/* 3. Newly Launched projects showcase */}
      <NewlyLaunchedSection />
      <ProjectShowcase />

      {/* 4. Customer Video Testimonials Showcase */}
      <CustomerTestimonials />

      {/* 5. The StepsStone Journal — Blog & Insights */}
      <JournalSection />

      {/* 6. StepsStone Properties Mega-Menu Directory (Replaces Corporate Legacy) */}
      <PropertyDirectory />
    </main>
  );
}
