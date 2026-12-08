import { Metadata } from "next";
import { upcomingProjects } from "@/data/site-data";
import { ProjectListingView } from "@/components/ui/ProjectListingView";

export const metadata: Metadata = {
  title: "Upcoming Plots in Chennai | New Plotted Layout Launches",
  description:
    "Preview upcoming gated residential plot layouts and resort villa land parcels by StepsStone Promoters in prime growth locations.",
};

export default function UpcomingPlotsPage() {
  const projects = upcomingProjects.filter((p) => p.category === "plots");

  return (
    <ProjectListingView
      title="Upcoming Plotted Layouts"
      subtitle="Early-Stage Investment Land"
      description="New layout launches undergoing statutory approvals and planning. Register for exclusive pre-launch booking advantages."
      projects={projects}
      category="plots"
      status="upcoming"
    />
  );
}
