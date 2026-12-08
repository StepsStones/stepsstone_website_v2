import { Metadata } from "next";
import { allProjects } from "@/data/site-data";
import { ProjectListingView } from "@/components/ui/ProjectListingView";

export const metadata: Metadata = {
  title: "CMDA & DTCP Approved Plots in Chennai & ECR | StepsStone",
  description:
    "Invest in premium residential plots and villa land along the scenic ECR corridor and key suburban locations. Clear titles, DTCP & RERA approved.",
};

export default function PlotsPage() {
  const plotProjects = allProjects.filter((p) => p.category === "plots");

  return (
    <ProjectListingView
      title="Residential & Villa Plots"
      subtitle="Prime Land Assets with Clear Titles"
      description="CMDA and DTCP approved gated plotted developments along high-growth stretches including the East Coast Road (ECR), Kovalam, Thiruvidanthai, and Kolathur."
      projects={plotProjects}
      category="plots"
    />
  );
}
