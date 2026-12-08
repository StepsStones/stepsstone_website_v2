"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Urbanist, Cormorant_Garamond } from "next/font/google";
import { ArrowUpRight } from "lucide-react";
import { JOURNAL_CATEGORIES, JournalCategoryId } from "@/data/journal-data";
import { cn } from "@/lib/utils";

const urbanist = Urbanist({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400"],
  display: "swap",
});

export const JournalSection: React.FC = () => {
  const [activeCategoryId, setActiveCategoryId] =
    useState<JournalCategoryId>("legal-document");

  const activeCategory =
    JOURNAL_CATEGORIES.find((cat) => cat.id === activeCategoryId) ??
    JOURNAL_CATEGORIES[0];

  const featuredArticles = activeCategory.articles.slice(0, 2);

  return (
    <section
      id="journal"
      className={cn(
        "relative w-full bg-[#EBEAE8] text-[#1A1A1A] py-14 sm:py-18 lg:py-20 border-t border-black/10 overflow-x-hidden scroll-mt-16",
        urbanist.className
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ========================================================= */}
        {/* 1. Top Header Row: Title Left + Category Tabs Right       */}
        {/* ========================================================= */}
        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6 mb-8 sm:mb-10">
          {/* Left: Eyebrow, Main Minimal Serif Title & Description */}
          <div className="max-w-xl">
            <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#8C6D32] mb-1.5">
              THE STEPSSTONE JOURNAL
            </p>
            <h2
              className={cn(
                "text-3xl sm:text-4xl lg:text-[42px] font-light tracking-tight leading-[1.12] text-[#1A1A1A]",
                cormorant.className
              )}
            >
              Ideas for Better Living.
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-stone-600 font-light leading-relaxed">
              Insights, inspiration and knowledge to help you make confident property decisions.
            </p>
          </div>

          {/* Right: Five Category Filter Tabs */}
          <nav
            aria-label="Journal Categories"
            className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto xl:overflow-visible pb-2 xl:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden shrink-0"
          >
            {JOURNAL_CATEGORIES.map((category) => {
              const isActive = category.id === activeCategory.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveCategoryId(category.id)}
                  aria-pressed={isActive}
                  className={cn(
                    "shrink-0 px-4 sm:px-5 py-2.5 text-xs tracking-wide transition-all duration-300 cursor-pointer whitespace-nowrap",
                    isActive
                      ? "bg-[#1A1A1A] text-white font-normal shadow-xs"
                      : "bg-transparent text-stone-600 hover:text-[#1A1A1A] hover:bg-black/5 font-light"
                  )}
                >
                  {category.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* ========================================================= */}
        {/* 2. Two Large Landscape Image Cards with Overlaid Content  */}
        {/* ========================================================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7">
          {featuredArticles.map((article, idx) => {
            const cardIndex = String(idx + 1).padStart(2, "0");
            return (
              <Link
                key={`${activeCategory.id}-${article.id}`}
                href={article.url}
                className="group relative block w-full min-h-[360px] sm:min-h-[410px] lg:min-h-[440px] overflow-hidden bg-stone-900"
              >
                {/* Full-Bleed Architectural / Editorial Background Photo */}
                <Image
                  src={article.image}
                  alt={article.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />

                {/* Editorial Gradient Scrim for Crisp Text Contrast */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/15 transition-opacity duration-500 group-hover:from-black/85" />

                {/* Overlaid Content */}
                <div className="relative z-10 h-full min-h-[360px] sm:min-h-[410px] lg:min-h-[440px] p-7 sm:p-10 flex flex-col justify-end text-left">
                  {/* Minimal Index / Category Eyebrow (not bold) */}
                  <p className="text-[10px] font-normal uppercase tracking-[0.24em] text-white/80 mb-2.5">
                    {cardIndex} / {article.categoryLabel}
                  </p>

                  {/* Minimal Light Serif Title (not bold) */}
                  <h3
                    className={cn(
                      "text-xl sm:text-[24px] lg:text-[26px] font-light tracking-normal leading-[1.28] text-white mb-6 max-w-lg line-clamp-2",
                      cormorant.className
                    )}
                  >
                    {article.title}
                  </h3>

                  {/* Sharp White Editorial Action Button */}
                  <div className="inline-flex items-center justify-between gap-6 bg-white text-stone-900 px-6 py-3 w-fit text-xs font-normal tracking-wide transition-colors duration-300 group-hover:bg-[#e87324] group-hover:text-white">
                    <span>Read Article</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};
