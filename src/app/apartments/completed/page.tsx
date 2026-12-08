import { Metadata } from "next";
import { completedProjects } from "@/data/site-data";
import { ProjectListingView } from "@/components/ui/ProjectListingView";

export const metadata: Metadata = {
  title: "Completed Apartments in Chennai | Ready to Move | StepsStone",
  description:
    "Delivered residential apartments by StepsStone Promoters including Vatsa Amaze, Vatsa 4 AVM, Vatsa Elite, Artithaa, and Laasya. 100% delivered with occupancy certificates.",
};

export default function CompletedApartmentsPage() {
  const projects = completedProjects.filter((p) => p.category === "apartments");

  return (
    <ProjectListingView
      title="Completed Apartments"
      subtitle="Ready-to-Move Track Record"
      description="Successfully handed over residential complexes across Chennai, representing over two decades of engineering excellence and customer trust."
      projects={projects}
      category="apartments"
      status="completed"
    />
  );
}
