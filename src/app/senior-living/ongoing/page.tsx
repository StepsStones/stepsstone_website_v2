import { Metadata } from "next";
import { ongoingProjects } from "@/data/site-data";
import { ProjectListingView } from "@/components/ui/ProjectListingView";

export const metadata: Metadata = {
  title: "Aalam Senior Living Phase 2 Pollachi | Ongoing Retirement Homes",
  description:
    "Explore StepsStone Aalam Phase 2 in Pollachi near Coimbatore. 1, 2 & 3 BHK barrier-free retirement apartments with 24/7 healthcare and Western Ghats views.",
};

export default function OngoingSeniorLivingPage() {
  const projects = ongoingProjects.filter((p) => p.category === "senior-living");

  return (
    <ProjectListingView
      title="Ongoing Senior Living"
      subtitle="Aalam Phase 2 &ndash; Pollachi"
      description="Active development of specialized age-friendly homes featuring round-the-clock nursing care, organic dining facilities, and therapeutic gardens."
      projects={projects}
      category="senior-living"
      status="ongoing"
    />
  );
}
