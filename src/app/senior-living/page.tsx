import { Metadata } from "next";
import { allProjects } from "@/data/site-data";
import { ProjectListingView } from "@/components/ui/ProjectListingView";

export const metadata: Metadata = {
  title: "Aalam Senior Living Communities | Pollachi & Chennai | StepsStone",
  description:
    "StepsStone Aalam Senior Living offers vibrant, barrier-free retirement communities tailored for adults 50+. Complete with 24/7 medical care, dining, and wellness.",
};

export default function SeniorLivingPage() {
  const seniorProjects = allProjects.filter((p) => p.category === "senior-living");

  return (
    <ProjectListingView
      title="Aalam Senior Living"
      subtitle="Dignified, Active & Secure Retirement (50+)"
      description="Specialized retirement communities offering barrier-free architecture, 24/7 medical assistance, nutritious dining, housekeeping, and vibrant social clubs in Pollachi and Chennai."
      projects={seniorProjects}
      category="senior-living"
    />
  );
}
