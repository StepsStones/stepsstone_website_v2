"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Source_Sans_3 } from "next/font/google";
import { ArrowRight, ChevronDown } from "lucide-react";
import {
  getMegaMenuData,
  MEGA_MENU_CATEGORIES,
  MegaMenuCategory,
} from "@/data/mega-menu-data";
import { Project } from "@/data/site-data";
import { cn } from "@/lib/utils";

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

interface StatusColumnProps {
  heading: string;
  projects: Project[];
  onSelect: () => void;
  colDelayMs: number;
  isOpen: boolean;
}

const MegaMenuColumn: React.FC<StatusColumnProps> = ({
  heading,
  projects,
  onSelect,
  colDelayMs,
  isOpen,
}) => {
  const compactList = projects.length > 7;

  return (
    <div
      style={{ transitionDelay: isOpen ? `${colDelayMs}ms` : "0ms" }}
      className={cn(
        "min-w-0 transition-[opacity,transform] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
        isOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
      )}
    >
      <p className="text-[9.5px] font-semibold uppercase tracking-[0.26em] text-[#EDE1D1]/55 mb-4 lg:mb-5">
        {heading}
      </p>

      {projects.length === 0 ? (
        <p className="text-[12.5px] text-[#EDE1D1]/40">New releases coming soon</p>
      ) : (
        <div
          className={cn(
            "flex flex-col items-start max-h-[375px] overflow-y-auto pr-2 [scrollbar-width:thin] [scrollbar-color:rgba(237,225,209,0.22)_transparent]",
            compactList ? "gap-2" : "gap-3.5"
          )}
        >
          {projects.map((project, idx) => (
            <Link
              key={project.id}
              href={`/project/${project.slug}`}
              onClick={onSelect}
              style={{
                transitionDelay: isOpen
                  ? `${colDelayMs + Math.min(idx, 10) * 18}ms`
                  : "0ms",
              }}
              className={cn(
                "group flex flex-col items-start text-left max-w-full transition-[opacity,transform] duration-300 ease-out motion-reduce:transition-none",
                isOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-1.5"
              )}
            >
              <span
                className={cn(
                  "font-normal leading-tight text-[#F5F2EC] group-hover:text-[#C9A96E] transition-colors duration-200",
                  compactList
                    ? "text-[13.5px] xl:text-[14px]"
                    : "text-[14.5px] xl:text-[15.5px]"
                )}
              >
                {project.name}
              </span>
              <span className="text-[11px] font-normal leading-tight text-[#EDE1D1]/50 mt-0.5">
                {project.location}
              </span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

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
          sourceSans.className,
          isOpen
            ? "opacity-100 translate-y-0 visible pointer-events-auto"
            : "opacity-0 -translate-y-1.5 invisible pointer-events-none"
        )}
      >
        <div
          key={data.category.id}
          className="max-w-[1440px] mx-auto px-8 xl:px-14 pt-7 lg:pt-8 pb-9 lg:pb-11"
        >
          {/* Top Header Line with Category Label, Thin Divider & Status Summary */}
          <div className="mb-6 lg:mb-7 flex items-center gap-5">
            <Link
              href={data.category.href}
              onClick={onClose}
              className="whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.3em] text-[#EDE1D1]/70 hover:text-[#C9A96E] transition-colors"
            >
              {data.category.label}
            </Link>
            <span aria-hidden="true" className="h-px flex-1 bg-white/[0.16]" />
            <p className="whitespace-nowrap text-[12px] font-normal text-[#F5F2EC]/55">
              {data.ongoing.length} ongoing &middot; {data.completed.length} completed &middot;{" "}
              {data.upcoming.length} upcoming
            </p>
          </div>

          {/* Four-Column Layout: ONGOING | COMPLETED | UPCOMING | RECENT PROJECT */}
          <div className="grid lg:grid-cols-[minmax(0,1.18fr)_minmax(0,1.18fr)_minmax(0,0.8fr)_300px] xl:grid-cols-[minmax(0,1.2fr)_minmax(0,1.2fr)_minmax(0,0.8fr)_380px] gap-6 lg:gap-8 xl:gap-12 items-start">
            <MegaMenuColumn
              heading="ONGOING"
              projects={data.ongoing}
              onSelect={onClose}
              colDelayMs={40}
              isOpen={isOpen}
            />
            <MegaMenuColumn
              heading="COMPLETED"
              projects={data.completed}
              onSelect={onClose}
              colDelayMs={90}
              isOpen={isOpen}
            />
            <MegaMenuColumn
              heading="UPCOMING"
              projects={data.upcoming}
              onSelect={onClose}
              colDelayMs={140}
              isOpen={isOpen}
            />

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
                  className="group block focus:outline-none"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-black/50 mb-4">
                    <Image
                      key={data.recentImage}
                      src={data.recentImage}
                      alt={`${data.recentProject.name} — ${data.recentProject.location}`}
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

                  <h3 className="text-[18px] xl:text-[20px] font-normal leading-snug text-[#F5F2EC] group-hover:text-[#C9A96E] transition-colors">
                    {data.recentProject.name}
                  </h3>
                  <p className="text-[11.5px] font-normal text-[#EDE1D1]/55 mt-0.5">
                    {data.recentProject.location}
                  </p>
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
    <div className={cn("space-y-1", sourceSans.className)}>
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
              className="w-full flex items-center justify-between py-2.5 px-2 text-left text-xs font-medium uppercase tracking-[0.18em] text-[#F5F2EC] hover:text-[#C9A96E] transition-colors cursor-pointer"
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
                {[
                  { label: "ONGOING", list: data.ongoing },
                  { label: "COMPLETED", list: data.completed },
                  { label: "UPCOMING", list: data.upcoming },
                ].map(
                  (group) =>
                    group.list.length > 0 && (
                      <div key={group.label}>
                        <p className="text-[9px] font-semibold uppercase tracking-[0.24em] text-[#C9A96E] mb-1.5">
                          {group.label}
                        </p>
                        <div className="space-y-1.5 max-h-44 overflow-y-auto pr-1">
                          {group.list.map((p) => (
                            <Link
                              key={p.id}
                              href={`/project/${p.slug}`}
                              onClick={onNavigate}
                              className="block py-1 text-left"
                            >
                              <span className="block text-[13px] text-[#F5F2EC] hover:text-[#C9A96E] leading-tight">
                                {p.name}
                              </span>
                              <span className="block text-[10.5px] text-[#EDE1D1]/50 leading-tight mt-0.5">
                                {p.location}
                              </span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    )
                )}

                {data.recentProject && (
                  <Link
                    href={`/project/${data.recentProject.slug}`}
                    onClick={onNavigate}
                    className="block pt-2 border-t border-white/10"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-black mb-2">
                      <Image
                        src={data.recentImage}
                        alt={data.recentProject.name}
                        fill
                        sizes="280px"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex items-center justify-between text-[9px] uppercase tracking-[0.22em] text-[#EDE1D1]/55">
                      <span>RECENT PROJECT</span>
                      <span className="text-[#C9A96E]">EXPLORE &rarr;</span>
                    </div>
                    <p className="text-[13.5px] text-[#F5F2EC] mt-0.5">
                      {data.recentProject.name}
                    </p>
                    <p className="text-[10.5px] text-[#EDE1D1]/50">
                      {data.recentProject.location}
                    </p>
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
