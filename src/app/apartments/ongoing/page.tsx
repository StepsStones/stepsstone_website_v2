import { Metadata } from "next";
import { ongoingProjects } from "@/data/site-data";
import { ProjectListingView } from "@/components/ui/ProjectListingView";

export const metadata: Metadata = {
  title: "Ongoing Apartments in Chennai | StepsStone Viraam 2 Porur",
  description:
    "Explore active apartment construction projects by StepsStone in Chennai. Featuring StepsStone Viraam 2 in Porur-Kattupakkam starting from ₹79 Lakhs.",
};

export default function OngoingApartmentsPage() {
  const projects = ongoingProjects.filter((p) => p.category === "apartments");

  return (
    <ProjectListingView
      title="Ongoing Apartments"
      subtitle="Under Active Construction"
      description="Modern residential apartments currently underway with active construction milestones, RERA registrations, and possession timelines."
      projects={projects}
      category="apartments"
      status="ongoing"
    />
  );
}
