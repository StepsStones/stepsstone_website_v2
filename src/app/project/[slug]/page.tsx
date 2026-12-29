import { Suspense } from "react";
import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  MapPin,
  ShieldCheck,
  CheckCircle,
  Phone,
  Mail,
  Sparkles,
} from "lucide-react";
import { allProjects, contactInfo } from "@/data/site-data";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { ProjectCard } from "@/components/ui/ProjectCard";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return allProjects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = allProjects.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.name} | ${project.location}, ${project.city} | StepsStone`,
    description: project.description,
  };
}

function ProjectDetailFallback() {
  return (
    <div className="w-full min-h-screen bg-[#fbf9f5]">
      <div className="pt-32 pb-16 bg-[#111312]" />
    </div>
  );
}

export default function ProjectDetailPage({ params }: ProjectPageProps) {
  return (
    <Suspense fallback={<ProjectDetailFallback />}>
      <ProjectDetailContent params={params} />
    </Suspense>
  );
}

async function ProjectDetailContent({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = allProjects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  // Related projects in the same category
  const relatedProjects = allProjects
    .filter((p) => p.category === project.category && p.id !== project.id)
    .slice(0, 3);

  const categoryName = {
    apartments: "Apartments",
    plots: "Residential Plots",
    "senior-living": "Senior Living",
  }[project.category];

  const statusLabel = {
    ongoing: "Under Active Construction",
    upcoming: "New Launch Pipeline",
    completed: "Ready to Move (Delivered)",
  }[project.status];

  return (
    <div className="w-full bg-[#fbf9f5] min-h-screen">
      {/* Top Project Hero Banner */}
      <section className="relative pt-36 pb-24 bg-[#121413] text-white border-b border-stone-800">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/80 via-stone-900 to-black/95" />
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px]" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-stone-400 mb-6">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link
              href={`/${project.category}`}
              className="hover:text-white transition-colors capitalize"
            >
              {categoryName}
            </Link>
            <span>/</span>
            <span className="text-amber-400">{project.name}</span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div>
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="px-3 py-1 bg-white/10 text-white border border-white/20 text-xs font-mono uppercase tracking-wider">
                  {categoryName}
                </span>
                <span className="px-3 py-1 bg-emerald-900/60 text-emerald-300 border border-emerald-500/30 text-xs font-mono uppercase tracking-wider">
                  {statusLabel}
                </span>
                {project.rera && (
                  <span className="px-3 py-1 bg-amber-950/80 text-amber-300 border border-amber-600/40 text-xs font-mono uppercase tracking-wider flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>RERA: {project.rera}</span>
                  </span>
                )}
              </div>

              <h1 className="font-sans text-4xl sm:text-5xl lg:text-6xl font-normal text-white tracking-tight mb-4">
                {project.name}
              </h1>

              <div className="flex items-center gap-2 text-stone-300 text-sm sm:text-base font-light">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
                <span>
                  {project.location}, {project.city}, Tamil Nadu
                </span>
              </div>
            </div>

            {/* Quick Price Block */}
            {project.startingPrice && (
              <div className="bg-white/5 border border-white/15 backdrop-blur-md p-6 rounded-sm text-right lg:min-w-[280px]">
                <span className="text-xs uppercase tracking-widest text-stone-300 block mb-1">
                  Starting Price
                </span>
                <div className="font-serif-luxury text-3xl sm:text-4xl font-bold text-amber-400">
                  {project.startingPrice}
                </div>
                {project.pricePerSqft && (
                  <span className="text-xs font-mono text-stone-400 block mt-1">
                    Rate: {project.pricePerSqft}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Main Content Layout */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Main Details (8 cols) */}
          <div className="lg:col-span-8 space-y-12">
            {/* Visual Architectural Showcase */}
            <div className="relative aspect-[16/9] bg-gradient-to-tr from-stone-950 via-emerald-950 to-stone-900 rounded-sm shadow-xl overflow-hidden p-8 flex flex-col justify-between text-white border border-stone-800">
              <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px]" />
              
              <div className="relative z-10 flex justify-between items-start">
                <span className="text-xs font-mono uppercase tracking-widest text-amber-400">
                  ARCHITECTURAL RENDERING &bull; STEPSSTONE
                </span>
                <span className="text-xs font-mono text-stone-400">
                  CHENNAI &bull; EST. 2004
                </span>
              </div>

              <div className="relative z-10 text-center py-8">
                <div className="font-sans text-4xl sm:text-5xl font-light text-white/90">
                  {project.name}
                </div>
                <div className="text-xs uppercase tracking-[0.3em] text-emerald-300 font-mono mt-3">
                  {project.location}
                </div>
              </div>

              <div className="relative z-10 flex justify-between items-end text-xs text-stone-300 font-mono border-t border-white/10 pt-4">
                <span>{project.configurations?.join(" | ") || "RESIDENTIAL"}</span>
                <span>{project.totalArea || "TAMIL NADU"}</span>
              </div>
            </div>

            {/* Quick Metrics Key Value Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-white p-6 rounded-sm border border-stone-200/80 shadow-xs">
              {project.configurations && (
                <div className="border-r border-stone-100 last:border-none pr-4">
                  <span className="text-[10px] uppercase tracking-wider text-stone-400 block font-semibold">
                    Configuration
                  </span>
                  <span className="font-serif-luxury text-lg font-medium text-stone-900 mt-1 block">
                    {project.configurations.join(", ")}
                  </span>
                </div>
              )}
              {project.unitSizes && (
                <div className="border-r border-stone-100 last:border-none pr-4">
                  <span className="text-[10px] uppercase tracking-wider text-stone-400 block font-semibold">
                    Unit Sizes
                  </span>
                  <span className="font-serif-luxury text-lg font-medium text-stone-900 mt-1 block">
                    {project.unitSizes}
                  </span>
                </div>
              )}
              {project.totalUnits && (
                <div className="border-r border-stone-100 last:border-none pr-4">
                  <span className="text-[10px] uppercase tracking-wider text-stone-400 block font-semibold">
                    Project Scale
                  </span>
                  <span className="font-serif-luxury text-lg font-medium text-stone-900 mt-1 block">
                    {project.totalUnits}
                  </span>
                </div>
              )}
              {project.totalArea && (
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-stone-400 block font-semibold">
                    Site Extent
                  </span>
                  <span className="font-serif-luxury text-lg font-medium text-stone-900 mt-1 block">
                    {project.totalArea}
                  </span>
                </div>
              )}
            </div>

            {/* Project Overview */}
            <div className="bg-white p-8 sm:p-10 rounded-sm border border-stone-200/80 shadow-xs space-y-4">
              <h2 className="font-serif-luxury text-2xl sm:text-3xl font-normal text-stone-900">
                Project Overview
              </h2>
              <p className="text-stone-700 leading-relaxed font-light text-base md:text-lg">
                {project.description}
              </p>
              <p className="text-stone-600 leading-relaxed font-light text-sm">
                StepsStone ensures every unit incorporates optimal ventilation, vastu adherence, robust civil construction, and verified title credentials approved by all leading banking institutions for seamless loan processing.
              </p>
            </div>

            {/* Highlights */}
            {project.highlights && project.highlights.length > 0 && (
              <div className="bg-white p-8 sm:p-10 rounded-sm border border-stone-200/80 shadow-xs">
                <h3 className="font-serif-luxury text-2xl font-normal text-stone-900 mb-6">
                  Key Distinctive Highlights
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {project.highlights.map((highlight, idx) => (
                    <div key={idx} className="flex items-center gap-3 p-3 bg-stone-50 rounded-sm border border-stone-100">
                      <CheckCircle className="w-4 h-4 text-emerald-700 shrink-0" />
                      <span className="text-sm font-medium text-stone-800">
                        {highlight}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Project Amenities */}
            {project.amenities && project.amenities.length > 0 && (
              <div className="bg-white p-8 sm:p-10 rounded-sm border border-stone-200/80 shadow-xs">
                <h3 className="font-serif-luxury text-2xl font-normal text-stone-900 mb-6">
                  Lifestyle &amp; Community Amenities
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {project.amenities.map((amenity, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-3 p-3.5 bg-[#fbf9f5] border border-stone-200/60 rounded-xs"
                    >
                      <Sparkles className="w-4 h-4 text-amber-600 shrink-0" />
                      <span className="text-xs uppercase tracking-wider font-semibold text-stone-800">
                        {amenity}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Technical Specifications */}
            {project.specifications && Object.keys(project.specifications).length > 0 && (
              <div className="bg-white p-8 sm:p-10 rounded-sm border border-stone-200/80 shadow-xs">
                <h3 className="font-serif-luxury text-2xl font-normal text-stone-900 mb-6">
                  Technical Specifications
                </h3>
                <div className="divide-y divide-stone-100">
                  {Object.entries(project.specifications).map(([key, value]) => (
                    <div key={key} className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <span className="text-xs uppercase tracking-wider text-stone-500 font-semibold capitalize">
                        {key}
                      </span>
                      <span className="sm:col-span-2 text-sm text-stone-800 font-light">
                        {value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sticky Sidebar (4 cols): Lead & Site Visit Booking */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white p-8 rounded-sm border border-stone-200/80 shadow-lg sticky top-28">
              <span className="text-[10px] uppercase tracking-widest text-[#d97706] font-mono block mb-1">
                Priority Booking
              </span>
              <h3 className="font-serif-luxury text-2xl font-normal text-stone-900 mb-2">
                Enquire for {project.name}
              </h3>
              <p className="text-xs text-stone-500 font-light mb-6">
                Receive instant floor plans, cost breakdown, and available unit numbers on WhatsApp/Email.
              </p>

              <form id="project-enquiry" className="space-y-4 scroll-mt-24">
                <div>
                  <input
                    type="text"
                    placeholder="Your Full Name *"
                    required
                    className="w-full px-4 py-3 border border-stone-200 rounded-xs text-xs focus:outline-none focus:border-[#1b4332]"
                  />
                </div>
                <div>
                  <input
                    type="tel"
                    placeholder="Mobile Number *"
                    required
                    className="w-full px-4 py-3 border border-stone-200 rounded-xs text-xs focus:outline-none focus:border-[#1b4332]"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    placeholder="Email Address *"
                    required
                    className="w-full px-4 py-3 border border-stone-200 rounded-xs text-xs focus:outline-none focus:border-[#1b4332]"
                  />
                </div>
                <div>
                  <select
                    className="w-full px-4 py-3 border border-stone-200 rounded-xs text-xs text-stone-600 focus:outline-none focus:border-[#1b4332]"
                    defaultValue=""
                  >
                    <option value="" disabled>
                      Select Preferred Configuration
                    </option>
                    {project.configurations?.map((conf) => (
                      <option key={conf} value={conf}>
                        {conf}
                      </option>
                    ))}
                    <option value="site-visit">Plan a Site Visit Only</option>
                  </select>
                </div>
                <div>
                  <textarea
                    rows={3}
                    placeholder="Preferred move-in timeline or budget note"
                    className="w-full px-4 py-3 border border-stone-200 rounded-xs text-xs focus:outline-none focus:border-[#1b4332] resize-none"
                  />
                </div>

                <button
                  type="button"
                  className="w-full py-3.5 bg-[#1b4332] text-white hover:bg-[#2d6a4f] transition-colors text-xs uppercase tracking-widest font-semibold rounded-xs shadow-sm cursor-pointer"
                >
                  Request Detailed Cost Sheet
                </button>
              </form>

              {/* Instant helpline in sidebar */}
              <div className="mt-6 pt-6 border-t border-stone-100 space-y-3 text-xs text-stone-600">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-amber-600" />
                  <span>Call Project Desk:</span>
                  <a href={`tel:${contactInfo.phones[0].number}`} className="font-semibold text-stone-900">
                    {contactInfo.phones[0].number}
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-amber-600" />
                  <span>Marketing:</span>
                  <a href={`mailto:${contactInfo.emails[0].email}`} className="font-semibold text-stone-900">
                    {contactInfo.emails[0].email}
                  </a>
                </div>
                <div className="pt-2">
                  <Link
                    href={`/schedule-visit?project=${project.slug}`}
                    className="block text-center py-2.5 bg-amber-500/10 border border-amber-500/40 text-amber-800 font-semibold hover:bg-amber-500/20 rounded-xs transition-colors"
                  >
                    Book Guided Site Inspection &rarr;
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Projects Carousel/Grid */}
        {relatedProjects.length > 0 && (
          <div className="mt-24 pt-16 border-t border-stone-200">
            <SectionTitle
              subtitle="Similar Developments"
              title={`More ${categoryName} by StepsStone`}
              align="left"
              className="mb-10"
            />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedProjects.map((rel) => (
                <ProjectCard key={rel.id} project={rel} />
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
