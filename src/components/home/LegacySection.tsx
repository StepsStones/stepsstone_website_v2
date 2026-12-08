/* eslint-disable @next/next/no-img-element */
"use client";

import React, { useState, useEffect, useRef } from "react";
import { Urbanist } from "next/font/google";
import { cn } from "@/lib/utils";

const urbanist = Urbanist({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

interface StatItem {
  id: string;
  target: number;
  suffix: string;
  label: string;
}

const STATS: StatItem[] = [
  {
    id: "years",
    target: 23,
    suffix: "+",
    label: "Years of Excellence",
  },
  {
    id: "projects",
    target: 105,
    suffix: "+",
    label: "Projects Delivered",
  },
  {
    id: "families",
    target: 5700,
    suffix: "+",
    label: "Happy Families",
  },
  {
    id: "markets",
    target: 4,
    suffix: "+",
    label: "Markets",
  },
];

const awardsData = [
  {
    id: "01",
    title: "Real Estate Award",
    image: "/assets/awards/real-estate-award.png",
  },
  {
    id: "02",
    title: "Global Quality Award",
    image: "/assets/awards/global-quality-award.png",
  },
  {
    id: "03",
    title: "Construction Industry Award",
    image: "/assets/awards/construction-industry-award.png",
  },
  {
    id: "04",
    title: "Builders Association of India",
    image: "/assets/awards/builders-association-award.png",
  },
  {
    id: "05",
    title: "Times Business Awards - 2023",
    image: "/assets/awards/times-business-award.png",
  },
];

// Single Stat Component with smooth count-up animation
const StatCounter: React.FC<{
  stat: StatItem;
  isVisible: boolean;
}> = ({ stat, isVisible }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return;
    let startTime: number | null = null;
    let frameId: number;
    const duration = 2000;

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      // Ease out cubic for a refined deceleration
      const ease = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(ease * stat.target));

      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      } else {
        setCount(stat.target);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [isVisible, stat.target]);

  const formattedCount = count.toLocaleString("en-IN") + stat.suffix;

  return (
    <div className="flex flex-col items-center justify-center text-center px-3 sm:px-5 py-2.5 sm:py-3.5 relative">
      {/* Large elegant number in refined serif typography */}
      <span className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl text-stone-900 font-normal tracking-tight mb-1 sm:mb-1.5">
        {formattedCount}
      </span>

      {/* Small uppercase label with wide tracking in Urbanist font */}
      <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] sm:tracking-[0.22em] text-stone-600">
        {stat.label}
      </span>
    </div>
  );
};

export const LegacySection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // 4x sequence duplication for seamless continuous infinite looping
  const marqueeItems = [...awardsData, ...awardsData, ...awardsData, ...awardsData];

  return (
    <section
      ref={sectionRef}
      id="legacy-awards"
      className={cn(
        "relative w-full text-stone-900 overflow-hidden font-urbanist pt-10 sm:pt-14 pb-8 sm:pb-10 border-b border-stone-200/60 scroll-mt-20 bg-cover bg-bottom bg-no-repeat bg-[#FAF7F2]",
        urbanist.className
      )}
      style={{
        backgroundImage: "url('/images/legacy-bg.jpg')",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ========================================================= */}
        {/* 1. Legacy Section Header (Compact & Elegant) */}
        {/* ========================================================= */}
        <div className="text-center max-w-3xl mx-auto mb-5 sm:mb-6">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-stone-900 mb-1.5">
            A Legacy Built on Vision
          </h2>
          <p className="text-xs sm:text-sm text-stone-600 font-light leading-relaxed max-w-xl mx-auto">
            Building exceptional spaces and creating lasting value through quality, trust and innovation.
          </p>
        </div>

        {/* ========================================================= */}
        {/* 2. Company Statistics: 4 in a horizontal row */}
        {/* ========================================================= */}
        <div className="relative max-w-5xl mx-auto mb-6 sm:mb-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 py-1">
            {STATS.map((stat) => (
              <StatCounter
                key={stat.id}
                stat={stat}
                isVisible={isVisible}
              />
            ))}
          </div>
        </div>

        {/* ========================================================= */}
        {/* 3. Awards and Accolades Header */}
        {/* ========================================================= */}
        <div className="mb-3 sm:mb-4 text-center max-w-3xl mx-auto">
          <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight leading-tight">
            Awards and accolades
          </h3>
        </div>
      </div>

      {/* ========================================================= */}
      {/* 4. Marquee Wrapper with Seamless Edge Fade */}
      {/* ========================================================= */}
      <div className="relative w-full overflow-hidden py-2 marquee-edge-fade">
        {/* Continuous Moving Track (Right to Left) */}
        <div className="animate-awards-infinite flex items-center gap-8 sm:gap-12">
          {marqueeItems.map((award, i) => (
            <div
              key={`${award.id}-${i}`}
              className="w-[170px] sm:w-[190px] md:w-[210px] shrink-0 flex flex-col items-center text-center group cursor-default transition-transform duration-300"
            >
              {/* Emblem / Image */}
              <div className="h-16 sm:h-20 flex items-center justify-center mb-2 transition-transform duration-300 group-hover:scale-105">
                <img
                  src={award.image}
                  alt={award.title}
                  loading="lazy"
                  className="max-h-14 sm:max-h-18 w-auto object-contain drop-shadow-sm select-none"
                />
              </div>
              {/* Title */}
              <p className="text-xs sm:text-xs md:text-sm font-medium text-slate-800 group-hover:text-[#e87324] transition-colors leading-snug tracking-tight max-w-[160px]">
                {award.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
