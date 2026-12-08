"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Project, ProjectCategory, ProjectStatus } from "@/data/site-data";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Calendar, PhoneCall, Filter } from "lucide-react";
import { contactInfo } from "@/data/site-data";

interface ProjectListingViewProps {
  title: string;
  subtitle: string;
  description: string;
  projects: Project[];
  category?: ProjectCategory;
  status?: ProjectStatus;
}

export const ProjectListingView: React.FC<ProjectListingViewProps> = ({
  title,
  subtitle,
  description,
  projects,
  category,
  status,
}) => {
  const [selectedCity, setSelectedCity] = useState<string>("all");

  const cities = ["all", ...Array.from(new Set(projects.map((p) => p.city)))];

  const filteredProjects =
    selectedCity === "all"
      ? projects
      : projects.filter((p) => p.city === selectedCity);

  return (
    <div className="w-full bg-[#fbf9f5] min-h-screen">
      {/* Editorial Header Banner */}
      <section className="relative pt-36 pb-20 bg-[#121413] text-white border-b border-stone-800">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/70 via-stone-900 to-stone-950/90" />
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px]" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-stone-400 mb-4">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            {category && (
              <>
                <Link
                  href={`/${category}`}
                  className="hover:text-white transition-colors capitalize"
                >
                  {category.replace("-", " ")}
                </Link>
                <span>/</span>
              </>
            )}
            <span className="text-amber-400 capitalize">
              {status || "Projects"}
            </span>
          </div>

          <span className="text-xs uppercase tracking-[0.25em] text-emerald-400 font-semibold block mb-2">
            {subtitle}
          </span>
          <h1 className="font-serif-luxury text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-white mb-4">
            {title}
          </h1>
          <p className="text-base sm:text-lg text-stone-300 font-light max-w-2xl leading-relaxed">
            {description}
          </p>
        </div>
      </section>

      {/* Main Listing Section */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-6">
        {/* Filter bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-8 mb-12 border-b border-stone-200 gap-4">
          <div className="text-sm text-stone-600 font-light">
            Showing <strong className="font-semibold text-stone-900">{filteredProjects.length}</strong> matching developments
          </div>

          {cities.length > 2 && (
            <div className="flex items-center gap-3">
              <span className="text-xs uppercase tracking-wider text-stone-500 font-semibold flex items-center gap-1">
                <Filter className="w-3.5 h-3.5" />
                <span>Filter City:</span>
              </span>
              <div className="flex gap-1">
                {cities.map((city) => (
                  <button
                    key={city}
                    onClick={() => setSelectedCity(city)}
                    className={`px-3 py-1.5 text-xs uppercase tracking-wider font-semibold rounded-xs transition-colors cursor-pointer ${
                      selectedCity === city
                        ? "bg-[#1b4332] text-white"
                        : "bg-white text-stone-600 border border-stone-200 hover:bg-stone-100"
                    }`}
                  >
                    {city === "all" ? "All Locations" : city}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Project Cards Grid */}
        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <div className="bg-white p-12 text-center rounded-sm border border-stone-200 max-w-lg mx-auto">
            <h3 className="font-serif-luxury text-2xl text-stone-800 mb-2">
              No Projects Listed
            </h3>
            <p className="text-stone-500 text-sm mb-6">
              New project launches in this category will be announced soon.
            </p>
            <Link
              href="/contact"
              className="inline-block px-6 py-2.5 bg-[#1b4332] text-white text-xs uppercase tracking-wider font-semibold"
            >
              Register Priority Interest
            </Link>
          </div>
        )}

        {/* Advisory Helpline strip */}
        <div className="mt-20 p-8 bg-white border border-stone-200/80 rounded-sm flex flex-col md:flex-row items-center justify-between gap-6 shadow-xs">
          <div>
            <h3 className="font-serif-luxury text-xl text-stone-900 font-medium">
              Need assistance finding the right property?
            </h3>
            <p className="text-xs text-stone-600 mt-1">
              Speak with our senior relationship manager for layout plans, pricing sheets, and bank eligibility.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <a
              href={`tel:${contactInfo.phones[0].number}`}
              className="px-5 py-2.5 border border-[#1b4332] text-[#1b4332] hover:bg-[#1b4332] hover:text-white transition-colors text-xs uppercase tracking-wider font-semibold flex items-center gap-2"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>{contactInfo.phones[0].number}</span>
            </a>
            <Link
              href="/schedule-visit"
              className="px-5 py-2.5 bg-[#d97706] hover:bg-[#b45309] text-white transition-colors text-xs uppercase tracking-wider font-semibold flex items-center gap-2"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Schedule Visit</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
