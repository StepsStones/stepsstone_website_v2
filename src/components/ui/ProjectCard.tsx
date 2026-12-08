"use client";

import React from "react";
import Link from "next/link";
import { MapPin, ArrowRight, Home, Maximize2, Layers } from "lucide-react";
import { Project } from "@/data/site-data";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  // Determine gradient color schemes for realistic architectural renders
  const gradientPresets: Record<string, string> = {
    "viraam-2": "from-emerald-950 via-stone-900 to-amber-950",
    "srinivasa-palms-thiruvidanthai": "from-teal-950 via-slate-900 to-stone-900",
    "secret-auraa": "from-cyan-950 via-emerald-950 to-stone-950",
    "avarta-resort-plots": "from-amber-950 via-stone-900 to-emerald-950",
    "vista-kolathur": "from-slate-900 via-stone-900 to-zinc-950",
    "aalam-pollachi-phase2": "from-emerald-900 via-stone-900 to-teal-950",
    "aalam-nemam": "from-stone-900 via-emerald-950 to-stone-950",
    "mogappair-west": "from-stone-900 via-zinc-800 to-stone-950",
    "vatsa-amaze": "from-stone-800 via-stone-900 to-emerald-950",
    "vatsa-4-avm": "from-slate-900 via-stone-900 to-amber-950",
  };

  const bgGradient =
    gradientPresets[project.slug] || "from-stone-900 via-emerald-950 to-stone-900";

  const categoryName = {
    apartments: "Apartments",
    plots: "Residential Plots",
    "senior-living": "Senior Living",
  }[project.category];

  const statusLabel = {
    ongoing: "Under Construction",
    upcoming: "New Launch",
    completed: "Ready to Move",
  }[project.status];

  const statusBadgeColor = {
    ongoing: "bg-emerald-700 text-white",
    upcoming: "bg-amber-600 text-white",
    completed: "bg-stone-700 text-white",
  }[project.status];

  return (
    <div className="group flex flex-col bg-white border border-stone-200/80 overflow-hidden card-hover-lift h-full">
      {/* Visual / Image Section */}
      <div className="relative aspect-[16/10] overflow-hidden bg-stone-900">
        <div
          className={cn(
            "absolute inset-0 bg-gradient-to-tr transition-transform duration-700 group-hover:scale-105",
            bgGradient
          )}
        >
          {/* Subtle architectural grid pattern overlay */}
          <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]" />
          
          {/* Subtle decorative architectural graphic representation */}
          <div className="absolute inset-0 flex flex-col justify-between p-6 text-white/40 font-mono text-xs select-none">
            <div className="flex justify-between items-start">
              <span>REF: {project.slug.toUpperCase().slice(0, 10)}</span>
              <span>{project.city}</span>
            </div>
            <div className="text-center font-serif-luxury text-xl tracking-widest text-white/20 uppercase font-light">
              StepsStone
            </div>
            <div className="flex justify-between items-end">
              <span>{project.totalArea || "Chennai"}</span>
              <span>EST. 2004</span>
            </div>
          </div>
        </div>

        {/* Top Badges */}
        <div className="absolute top-4 left-4 right-4 flex justify-between items-center pointer-events-none z-10">
          <span className="text-[11px] font-medium uppercase tracking-wider px-2.5 py-1 bg-white/95 text-stone-800 backdrop-blur-sm shadow-sm">
            {categoryName}
          </span>
          <span
            className={cn(
              "text-[11px] font-medium uppercase tracking-wider px-2.5 py-1 backdrop-blur-sm shadow-sm",
              statusBadgeColor
            )}
          >
            {statusLabel}
          </span>
        </div>

        {/* Price Tag Overlay at Bottom of Image */}
        {project.startingPrice && (
          <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex justify-between items-end text-white">
            <div>
              <span className="text-[10px] uppercase tracking-wider text-stone-300 block">Starting from</span>
              <span className="text-lg md:text-xl font-semibold tracking-tight text-amber-400">
                {project.startingPrice}
              </span>
            </div>
            {project.pricePerSqft && (
              <span className="text-xs text-stone-300 font-mono">
                {project.pricePerSqft}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Content Section */}
      <div className="p-6 flex flex-col flex-grow justify-between bg-white">
        <div>
          {/* Location */}
          <div className="flex items-center gap-1.5 text-stone-500 text-xs mb-2 uppercase tracking-wider">
            <MapPin className="w-3.5 h-3.5 text-[#1b4332]" />
            <span>{project.location}, {project.city}</span>
          </div>

          {/* Project Name */}
          <h3 className="font-serif-luxury text-xl md:text-2xl font-normal text-stone-900 group-hover:text-[#1b4332] transition-colors line-clamp-1 mb-3">
            {project.name}
          </h3>

          {/* Short Excerpt */}
          <p className="text-stone-600 text-sm line-clamp-2 font-light leading-relaxed mb-5">
            {project.description}
          </p>

          {/* Key Specifications Pill Row */}
          <div className="grid grid-cols-2 gap-2 pt-4 border-t border-stone-100 text-xs text-stone-600 mb-6">
            {project.configurations && (
              <div className="flex items-center gap-2">
                <Home className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                <span className="truncate">{project.configurations.join(", ")}</span>
              </div>
            )}
            {project.unitSizes && (
              <div className="flex items-center gap-2">
                <Maximize2 className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                <span className="truncate">{project.unitSizes}</span>
              </div>
            )}
            {project.totalUnits && (
              <div className="flex items-center gap-2">
                <Layers className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                <span className="truncate">{project.totalUnits}</span>
              </div>
            )}
            {project.rera && (
              <div className="flex items-center gap-2 col-span-2 text-[11px] text-stone-500 font-mono">
                <span className="text-emerald-700 font-semibold">RERA:</span>
                <span className="truncate">{project.rera}</span>
              </div>
            )}
          </div>
        </div>

        {/* CTA Button */}
        <Link
          href={`/project/${project.slug}`}
          className="inline-flex items-center justify-between w-full py-2.5 px-4 text-xs font-semibold uppercase tracking-wider text-[#1b4332] border border-stone-200 group-hover:border-[#1b4332] group-hover:bg-[#1b4332] group-hover:text-white transition-all duration-300"
        >
          <span>View Project Details</span>
          <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  );
};
