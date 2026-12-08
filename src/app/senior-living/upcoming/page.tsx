import { Metadata } from "next";
import { upcomingProjects } from "@/data/site-data";
import { ProjectListingView } from "@/components/ui/ProjectListingView";

export const metadata: Metadata = {
  title: "Upcoming Senior Living Communities | Aalam by StepsStone",
  description:
    "Upcoming retirement communities and senior living expansions planned across serene locations in Tamil Nadu by StepsStone.",
};

export default function UpcomingSeniorLivingPage() {
  const projects = upcomingProjects.filter((p) => p.category === "senior-living");

  return (
    <ProjectListingView
      title="Upcoming Senior Living"
      subtitle="Future Communities in Planning"
      description="Expanding our senior wellness living footprint into scenic retirement vectors. Inquire to join the priority advisory circle."
      projects={projects}
      category="senior-living"
      status="upcoming"
    />
  );
}
