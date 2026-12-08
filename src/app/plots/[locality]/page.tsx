import { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectListingView } from "@/components/ui/ProjectListingView";
import { LOCALITY_PAGES, getLocalityProjects } from "@/data/locality-pages";

interface PageProps {
  params: Promise<{ locality: string }>;
}

export async function generateStaticParams() {
  return LOCALITY_PAGES.filter((l) => l.category === "plots").map((l) => ({
    locality: l.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locality } = await params;
  const meta = LOCALITY_PAGES.find(
    (l) => l.category === "plots" && l.slug === locality
  );
  if (!meta) return { title: "Plots | StepsStone Promoters" };
  return {
    title: `${meta.title} | StepsStone Promoters`,
    description: meta.description,
  };
}

export default async function PlotLocalityPage({ params }: PageProps) {
  const { locality } = await params;
  const meta = LOCALITY_PAGES.find(
    (l) => l.category === "plots" && l.slug === locality
  );

  if (!meta) notFound();

  const projects = getLocalityProjects("plots", meta.matchTerms);

  return (
    <ProjectListingView
      title={meta.title}
      subtitle={meta.subtitle}
      description={meta.description}
      projects={projects}
      category="plots"
    />
  );
}
