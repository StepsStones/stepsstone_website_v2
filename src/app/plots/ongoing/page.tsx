import { Metadata } from "next";
import { ongoingProjects } from "@/data/site-data";
import { ProjectListingView } from "@/components/ui/ProjectListingView";

export const metadata: Metadata = {
  title: "Ongoing Villa Plots in ECR & Chennai | Secret Auraa & Srinivasa Palms",
  description:
    "Explore active residential plot developments along ECR including StepsStone Secret Auraa, Srinivasa Palms Thiruvidanthai, and Avarta Resort Plots. Starting ₹22 Lakhs.",
};

export default function OngoingPlotsPage() {
  const projects = ongoingProjects.filter((p) => p.category === "plots");

  return (
    <ProjectListingView
      title="Ongoing Residential Plots"
      subtitle="Prime Coastal & Suburban Corridors"
      description="Active plotted communities with ongoing infrastructure development, blacktop roads, street lighting, and immediate registration."
      projects={projects}
      category="plots"
      status="ongoing"
    />
  );
}
