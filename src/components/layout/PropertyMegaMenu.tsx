"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import {
  getMegaMenuData,
  MEGA_MENU_CATEGORIES,
  MegaMenuCategory,
} from "@/data/mega-menu-data";
import { Project } from "@/data/site-data";
import { cn } from "@/lib/utils";

const PROJECT_LIMIT = 5;

function ProjectLabel({ project, featured = false }: { project: Project; featured?: boolean }) {
  const [base, ...qualifiers] = project.name.replace(/^StepsStone\s+/i, "").split(/\s+[–—-]\s+/);
  const phasePattern = /\bphases?\s+(?:\d+|[IVX]+)(?:\s*&\s*(?:\d+|[IVX]+))?/i;
  const phase = project.name.match(phasePattern)?.[0];
  const title = base.replace(phasePattern, "").trim();
  const location = project.location;
  const qualifier = qualifiers.join(" – ").replace(phasePattern, "").replace(/[,\s]+$/, "");
  const subtitle = [
    title.toLowerCase() !== location.toLowerCase() && location,
    qualifier && !location.toLowerCase().includes(qualifier.toLowerCase()) && qualifier,
    phase && !phasePattern.test(location) && phase,
  ].filter(Boolean).join(" · ");

  return (
    <>
      <span title={title} className={cn(
        "block truncate font-medium leading-[1.25] text-[#F5F2EC] group-hover:text-[#C9A96E] group-focus-visible:text-[#C9A96E] transition-colors duration-200",
        featured ? "text-[15px] lg:text-[18px]" : "text-[15px] xl:text-base"
      )}>
        {title}
      </span>
      {subtitle && <span className="block text-[12px] leading-tight text-[#EDE1D1]/65">{subtitle}</span>}
    </>
  );
}

interface MegaMenuColumnProps {
  heading: string;
  projects: Project[];
  viewAllHref: string;
  onSelect: () => void;
  colDelayMs?: number;
  isOpen: boolean;
}

function MegaMenuColumn({ heading, projects, viewAllHref, onSelect, colDelayMs = 0, isOpen }: MegaMenuColumnProps) {
  return (
    <div
      style={{ transitionDelay: isOpen ? `${colDelayMs}ms` : "0ms" }}
      className={cn(
        "min-w-0 transition-[opacity,transform] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
        isOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
      )}
    >
      <p className="mb-1 lg:mb-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C9A96E] lg:text-[#EDE1D1]/65">
        {heading}
      </p>
      {projects.length === 0 && (
        <p className="text-[12.5px] text-[#EDE1D1]/55">New releases coming soon</p>
      )}
      {projects.slice(0, PROJECT_LIMIT).map((project, index) => (
        <Link
          key={project.id}
          href={`/project/${project.slug}`}
          onClick={onSelect}
          style={{ transitionDelay: isOpen ? `${colDelayMs + index * 18}ms` : "0ms" }}
          className={cn(
            "group block py-1.5 lg:py-1 text-left transition-[opacity,transform] duration-300 ease-out motion-reduce:transition-none",
            isOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-1.5"
          )}
        >
          <ProjectLabel project={project} />
        </Link>
      ))}
      {projects.length > PROJECT_LIMIT && (
        <Link
          href={viewAllHref}
          onClick={onSelect}
          aria-label={`View all projects in ${heading}`}
          className="mt-1 flex items-center gap-2 border-t border-white/10 pt-2 pb-1 text-[13px] font-medium text-[#C9A96E] hover:underline"
        >
          View all projects <ArrowRight aria-hidden="true" size={13} />
        </Link>
      )}
    </div>
  );
}

interface DesktopPropertyMegaMenuProps {
  activeCategory: MegaMenuCategory | null;
  onClose: () => void;
  onMouseEnterPanel: () => void;
  onMouseLeavePanel: () => void;
}

/**
 * Full-width dark-charcoal 4-column desktop mega-menu modeled after the Emaar reference.
 * Columns: ONGOING | COMPLETED | UPCOMING | RECENT PROJECT.
 */
export const DesktopPropertyMegaMenu: React.FC<DesktopPropertyMegaMenuProps> = ({
  activeCategory,
  onClose,
  onMouseEnterPanel,
  onMouseLeavePanel,
}) => {
  const isOpen = activeCategory !== null;
  const data = getMegaMenuData(activeCategory ?? "plots");

  return (
      /* Full-width Mega-Menu Drawer */
      <div
        role="region"
        aria-label={
          activeCategory
            ? `${data.category.label} properties mega-menu`
            : "Property portfolio menu"
        }
        data-mega-menu-open={isOpen ? "true" : "false"}
        data-mega-category={activeCategory ?? ""}
        onMouseEnter={onMouseEnterPanel}
        onMouseLeave={onMouseLeavePanel}
        className={cn(
          "hidden lg:block absolute left-0 right-0 top-full z-50 bg-[#191817] border-b border-[#EDE1D1]/[0.18] shadow-[0_24px_60px_rgba(0,0,0,0.68)] transition-[opacity,transform,visibility] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
          isOpen
            ? "opacity-100 translate-y-0 visible pointer-events-auto"
            : "opacity-0 -translate-y-1.5 invisible pointer-events-none"
        )}
      >
        <div
          key={data.category.id}
          className="max-w-[1440px] mx-auto px-8 xl:px-14 py-4 xl:py-5"
        >
          {/* Top Header Line with Category Label, Thin Divider & Status Summary */}
          <div className="mb-4 flex items-center gap-5">
            <Link
              href={data.category.href}
              onClick={onClose}
              className="whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.3em] text-[#EDE1D1]/70 hover:text-[#C9A96E] transition-colors"
            >
              {data.category.label}
            </Link>
            <span aria-hidden="true" className="h-px flex-1 bg-white/[0.16]" />
            <p className="whitespace-nowrap text-[12px] font-normal text-[#F5F2EC]/55">
              {data.summaryText}
            </p>
          </div>

          {/* Four-Column Layout: 3 List Columns | RECENT PROJECT */}
          <div className="grid lg:grid-cols-[minmax(0,1.18fr)_minmax(0,1.18fr)_minmax(0,0.9fr)_26%] xl:grid-cols-[minmax(0,1.2fr)_minmax(0,1.2fr)_minmax(0,0.9fr)_28%] gap-4 xl:gap-6 items-start">
            {data.columns.map((col, index) => (
              <MegaMenuColumn
                key={col.key}
                heading={col.heading}
                projects={col.projects}
                viewAllHref={col.viewAllHref}
                onSelect={onClose}
                colDelayMs={40 + index * 50}
                isOpen={isOpen}
              />
            ))}

            {/* Column 4: RECENT PROJECT Featured Showcase */}
            {data.recentProject && (
              <div
                style={{ transitionDelay: isOpen ? "180ms" : "0ms" }}
                className={cn(
                  "min-w-0 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                  isOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
                )}
              >
                <Link
                  href={`/project/${data.recentProject.slug}`}
                  onClick={onClose}
                  className="group block"
                >
                  <div className="relative aspect-video w-full overflow-hidden bg-black/50 mb-2">
                    <Image
                      key={data.recentImage}
                      src={data.recentImage}
                      alt=""
                      fill
                      sizes="(max-width: 1280px) 310px, 390px"
                      priority
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                    />
                  </div>

                  <div className="flex items-center justify-between gap-4 mb-1.5">
                    <span className="text-[9.5px] font-semibold uppercase tracking-[0.26em] text-[#EDE1D1]/55">
                      RECENT PROJECT
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[9.5px] font-semibold uppercase tracking-[0.24em] text-[#F5F2EC] group-hover:text-[#C9A96E] transition-colors">
                      <span>EXPLORE</span>
                      <ArrowRight className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </div>

                  <ProjectLabel project={data.recentProject} featured />
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
  );
};

interface MobilePropertyMenuAccordionsProps {
  onNavigate: () => void;
}

/**
 * Expandable touch-friendly category sections for Mobile & Tablet navigation (< lg).
 */
export const MobilePropertyMenuAccordions: React.FC<
  MobilePropertyMenuAccordionsProps
> = ({ onNavigate }) => {
  const [expandedCategory, setExpandedCategory] =
    useState<MegaMenuCategory | null>(null);

  return (
    <div className="space-y-1">
      {MEGA_MENU_CATEGORIES.map((cat) => {
        const isExpanded = expandedCategory === cat.id;
        const data = isExpanded ? getMegaMenuData(cat.id) : null;

        return (
          <div key={cat.id} className="border-b border-white/10 last:border-b-0">
            <button
              type="button"
              data-mobile-mega-cat={cat.id}
              onClick={() =>
                setExpandedCategory((prev) => (prev === cat.id ? null : cat.id))
              }
              aria-expanded={isExpanded}
              className="w-full flex items-center justify-between py-2.5 px-2 text-left text-xs font-medium uppercase tracking-nav text-[#F5F2EC] hover:text-[#C9A96E] transition-colors cursor-pointer"
            >
              <span>{cat.label}</span>
              <ChevronDown
                className={cn(
                  "w-3.5 h-3.5 text-[#EDE1D1]/60 transition-transform duration-200",
                  isExpanded && "rotate-180 text-[#C9A96E]"
                )}
              />
            </button>

            {isExpanded && data && (
              <div className="pb-3 pt-1 px-2 space-y-3 bg-[#191817]">
                {data.columns
                  .filter((col) => col.projects.length > 0)
                  .map((col) => (
                    <MegaMenuColumn
                      key={col.key}
                      heading={col.heading}
                      projects={col.projects}
                      viewAllHref={col.viewAllHref}
                      onSelect={onNavigate}
                      isOpen
                    />
                  ))}

                {data.recentProject && (
                  <Link
                    href={`/project/${data.recentProject.slug}`}
                    onClick={onNavigate}
                    className="group block pt-2 border-t border-white/10"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-black mb-2">
                      <Image
                        src={data.recentImage}
                        alt=""
                        fill
                        sizes="280px"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex items-center justify-between text-[9px] uppercase tracking-[0.22em] text-[#EDE1D1]/55">
                      <span>RECENT PROJECT</span>
                      <span className="text-[#C9A96E]">EXPLORE &rarr;</span>
                    </div>
                    <ProjectLabel project={data.recentProject} featured />
                  </Link>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
