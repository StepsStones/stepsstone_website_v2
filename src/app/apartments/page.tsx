import { Metadata } from "next";
import { allProjects } from "@/data/site-data";
import { ProjectListingView } from "@/components/ui/ProjectListingView";

export const metadata: Metadata = {
  title: "Residential Apartments in Chennai | Ongoing, Upcoming & Completed",
  description:
    "Explore residential apartments by StepsStone Promoters in prime locations like Porur, Kattupakkam, Mogappair, and West Mambalam. 100% Vastu-compliant with no common wall design.",
};

export default function ApartmentsPage() {
  const apartmentProjects = allProjects.filter((p) => p.category === "apartments");

  return (
    <ProjectListingView
      title="Residential Apartments"
      subtitle="Contemporary Urban Living"
      description="Thoughtfully planned 2 & 3 BHK homes featuring 100% Vastu-compliant architecture, zero common wall concepts, and curated lifestyle amenities across Chennai's prime growth corridors."
      projects={apartmentProjects}
      category="apartments"
    />
  );
}
