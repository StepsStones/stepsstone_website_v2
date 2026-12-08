"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Urbanist } from "next/font/google";
import { ChevronDown } from "lucide-react";
import { DIRECTORY_TABS, DirectoryTabId } from "@/data/directory-data";
import { cn } from "@/lib/utils";

const urbanist = Urbanist({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const PropertyDirectory: React.FC = () => {
  const [activeTabId, setActiveTabId] = useState<DirectoryTabId>("apartments");
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [openMobileGroups, setOpenMobileGroups] = useState<Record<string, boolean>>({
    "ONGOING PROJECTS": true,
    "UPCOMING PROJECTS": true,
    "COMPLETED PROJECTS": true,
  });

  const activeIndex = DIRECTORY_TABS.findIndex((t) => t.id === activeTabId);
  const activeTab = DIRECTORY_TABS[activeIndex] ?? DIRECTORY_TABS[0];

  const handleTabChange = (tabId: DirectoryTabId) => {
    if (tabId === activeTabId) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setActiveTabId(tabId);
      setIsTransitioning(false);
    }, 130);
  };

  const toggleMobileGroup = (key: string) => {
    setOpenMobileGroups((prev) => ({
      ...prev,
      [key]: !(prev[key] ?? true),
    }));
  };

  return (
    <section
      id="property-directory"
      aria-label="StepsStone Project Directory"
      className={cn(
        "relative w-full bg-[#2D2B2B] text-white py-12 sm:py-16 lg:py-20 overflow-x-hidden",
        urbanist.className
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* ========================================================= */}
        {/* 1. Top Five Equally Distributed Navigation Tabs           */}
        {/* ========================================================= */}
        <div className="relative border-b border-white/15">
          {/* Desktop & Tablet 5-Tab Bar */}
          <div
            role="tablist"
            aria-label="Property Categories"
            className="hidden md:grid grid-cols-5 relative"
          >
            {DIRECTORY_TABS.map((tab) => {
              const isActive = tab.id === activeTab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleTabChange(tab.id)}
                  className={cn(
                    "py-4 px-2 text-center text-sm lg:text-[15px] tracking-wide transition-colors duration-200 cursor-pointer select-none",
                    isActive
                      ? "text-white font-semibold"
                      : "text-white/80 hover:text-white font-medium"
                  )}
                >
                  {tab.label}
                </button>
              );
            })}

            {/* Smooth Sliding Orange/Yellow Active Underline */}
            <span
              aria-hidden="true"
              className="absolute bottom-[-1px] left-0 h-[2.5px] bg-[#FFA500] transition-transform duration-300 ease-out"
              style={{
                width: `${100 / DIRECTORY_TABS.length}%`,
                transform: `translateX(${activeIndex * 100}%)`,
              }}
            />
          </div>

          {/* Mobile Compact Scrollable Tabs */}
          <div
            role="tablist"
            aria-label="Property Categories Mobile"
            className="flex md:hidden items-center gap-2 overflow-x-auto pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {DIRECTORY_TABS.map((tab) => {
              const isActive = tab.id === activeTab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleTabChange(tab.id)}
                  className={cn(
                    "shrink-0 px-3.5 py-2 text-xs sm:text-sm tracking-wide transition-all duration-200 cursor-pointer border-b-2 whitespace-nowrap",
                    isActive
                      ? "text-white font-semibold border-[#FFA500]"
                      : "text-white/75 hover:text-white font-medium border-transparent"
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* ========================================================= */}
        {/* 2. Three Evenly Spaced Columns (Desktop & Tablet)         */}
        {/* ========================================================= */}
        <div
          role="tabpanel"
          className={cn(
            "transition-all duration-200 ease-out",
            isTransitioning
              ? "opacity-0 translate-y-1.5"
              : "opacity-100 translate-y-0"
          )}
        >
          {/* Desktop / Tablet 3 Columns */}
          <div className="hidden md:grid grid-cols-3 gap-8 lg:gap-14 pt-10 sm:pt-12">
            {activeTab.columns.map((column, colIdx) => (
              <div
                key={`${activeTab.id}-col-${colIdx}`}
                className="flex flex-col items-center text-center"
              >
                {column.heading && (
                  <h3 className="text-xs lg:text-[13px] font-bold uppercase tracking-[0.1em] text-white mb-6">
                    {column.heading}
                  </h3>
                )}

                <ul className="space-y-4 w-full">
                  {column.links.map((item) => (
                    <li key={`${item.href}-${item.label}`}>
                      <Link
                        href={item.href}
                        className="inline-block text-sm lg:text-[15px] font-normal text-[#FFA500] hover:text-[#FFC94D] transition-colors duration-200 leading-relaxed"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Mobile Collapsible Project Categories */}
          <div className="md:hidden divide-y divide-white/10 pt-4">
            {activeTab.columns.map((column, colIdx) => {
              const groupKey = column.heading || `${activeTab.id}-${colIdx}`;
              const isOpen = openMobileGroups[groupKey] ?? true;

              return (
                <div key={`${activeTab.id}-mcol-${colIdx}`} className="py-2">
                  <button
                    type="button"
                    onClick={() => toggleMobileGroup(groupKey)}
                    aria-expanded={isOpen}
                    className="w-full py-3 flex items-center justify-between text-left text-xs font-bold uppercase tracking-[0.12em] text-white cursor-pointer"
                  >
                    <span>{column.heading || activeTab.label}</span>
                    <ChevronDown
                      className={cn(
                        "w-4 h-4 text-[#FFA500] transition-transform duration-200",
                        isOpen ? "rotate-180" : "rotate-0"
                      )}
                    />
                  </button>

                  {isOpen && (
                    <ul className="pb-4 pt-1 space-y-2.5 text-center">
                      {column.links.map((item) => (
                        <li key={`${item.href}-${item.label}`}>
                          <Link
                            href={item.href}
                            className="inline-block py-1 text-sm font-normal text-[#FFA500] hover:text-[#FFC94D] transition-colors duration-200"
                          >
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
