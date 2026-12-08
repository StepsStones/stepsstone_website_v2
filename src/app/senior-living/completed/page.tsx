import { Metadata } from "next";
import { completedProjects } from "@/data/site-data";
import { ProjectListingView } from "@/components/ui/ProjectListingView";

export const metadata: Metadata = {
  title: "Delivered Senior Living Communities | Aalam Pollachi & Nemam",
  description:
    "Explore delivered retirement communities by StepsStone: Aalam Phase 1 Pollachi and Aalam Nemam near Poonamallee, Chennai.",
};

export default function CompletedSeniorLivingPage() {
  const projects = completedProjects.filter((p) => p.category === "senior-living");

  return (
    <ProjectListingView
      title="Completed Senior Living"
      subtitle="Thriving Retirement Enclaves"
      description="Established, vibrant communities where senior citizens live active, secure, and fulfilling lives surrounded by friends and attentive care."
      projects={projects}
      category="senior-living"
      status="completed"
    />
  );
}
