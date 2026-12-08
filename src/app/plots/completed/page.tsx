import { Metadata } from "next";
import { completedProjects } from "@/data/site-data";
import { ProjectListingView } from "@/components/ui/ProjectListingView";

export const metadata: Metadata = {
  title: "Delivered Residential Plots | Srinivasa Palms Series & Cloud 9",
  description:
    "Delivered gated plotted layouts by StepsStone across Thirumazhisai, Kovalam, Kelambakkam, Poonamallee, Singaperumal Koil, and Kodaikanal.",
};

export default function CompletedPlotsPage() {
  const projects = completedProjects.filter((p) => p.category === "plots");

  return (
    <ProjectListingView
      title="Completed Plotted Layouts"
      subtitle="Delivered & Handed Over Communities"
      description="Proven plotted developments delivered with infrastructure, avenue trees, electricity connections, and 100% legal clearance."
      projects={projects}
      category="plots"
      status="completed"
    />
  );
}
