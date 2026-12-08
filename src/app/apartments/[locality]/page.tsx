import { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectListingView } from "@/components/ui/ProjectListingView";
import { LOCALITY_PAGES, getLocalityProjects } from "@/data/locality-pages";

interface PageProps {
  params: Promise<{ locality: string }>;
}

export async function generateStaticParams() {
  return LOCALITY_PAGES.filter((l) => l.category === "apartments").map((l) => ({
    locality: l.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locality } = await params;
  const meta = LOCALITY_PAGES.find(
    (l) => l.category === "apartments" && l.slug === locality
  );
  if (!meta) return { title: "Apartments | StepsStone Promoters" };
  return {
    title: `${meta.title} | StepsStone Promoters`,
    description: meta.description,
  };
}

export default async function ApartmentLocalityPage({ params }: PageProps) {
  const { locality } = await params;
  const meta = LOCALITY_PAGES.find(
    (l) => l.category === "apartments" && l.slug === locality
  );

  if (!meta) notFound();

  const projects = getLocalityProjects("apartments", meta.matchTerms);

  return (
    <ProjectListingView
      title={meta.title}
      subtitle={meta.subtitle}
      description={meta.description}
      projects={projects}
      category="apartments"
    />
  );
}
