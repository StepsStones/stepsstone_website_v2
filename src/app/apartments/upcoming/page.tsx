import { Metadata } from "next";
import { upcomingProjects } from "@/data/site-data";
import { ProjectListingView } from "@/components/ui/ProjectListingView";

export const metadata: Metadata = {
  title: "Upcoming Apartments in Chennai | New Launches",
  description:
    "Preview upcoming apartment developments by StepsStone Promoters in prime residential sectors including Mogappair West. Register for pre-launch offers.",
};

export default function UpcomingApartmentsPage() {
  const projects = upcomingProjects.filter((p) => p.category === "apartments");

  return (
    <ProjectListingView
      title="Upcoming Apartments"
      subtitle="New Launches & Pipeline"
      description="Exclusive pre-launch residential apartment opportunities designed for high lifestyle and early-buyer price advantages."
      projects={projects}
      category="apartments"
      status="upcoming"
    />
  );
}
