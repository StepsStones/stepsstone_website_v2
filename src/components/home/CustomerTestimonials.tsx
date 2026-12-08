"use client";

import React, { useState, useEffect, useRef } from "react";
import { Urbanist, Cormorant_Garamond } from "next/font/google";
import { Play, X, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

const urbanist = Urbanist({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  display: "swap",
});

interface TestimonialItem {
  id: number;
  name: string;
  project: string;
  location: string;
  youtubeId: string;
  quote: string;
}

const testimonialsData: TestimonialItem[] = [
  {
    id: 1,
    name: "Chandramohan & Kirithika",
    project: "StepsStone Viraam",
    location: "Kattupakkam, Chennai",
    youtubeId: "e-r_5nKzxk4",
    quote:
      "StepsStone delivered our home right on schedule with immaculate construction quality. The process was completely transparent, from legal documentation to final possession.",
  },
  {
    id: 2,
    name: "Krishnan",
    project: "StepsStone Secret Auraa",
    location: "ECR Nemmeli",
    youtubeId: "PZRc2RY7PCE",
    quote:
      "Finding DTCP and CMDA approved plots with 100% clear titles on ECR was made completely hassle-free by StepsStone. Excellent post-sales support and outstanding land appreciation.",
  },
  {
    id: 3,
    name: "Sathya Sai & Tushar Kanta Sahoo",
    project: "StepsStone Vatsa 4 AVM",
    location: "Porur, Chennai",
    youtubeId: "CtwUZbCikwg",
    quote:
      "We compared multiple builders in Porur and Kattupakkam, but StepsStone stood out for their architectural planning, ventilation, and sincere customer commitment.",
  },
  {
    id: 4,
    name: "Anantha Krishnan",
    project: "Aalam Senior Living",
    location: "Pollachi, Coimbatore",
    youtubeId: "MhB3f3Uz5E4",
    quote:
      "Aalam Senior Living offers peaceful and secure living with prompt healthcare, wholesome pure vegetarian dining, and respectful community staff. A truly dignified golden age.",
  },
];

export default function CustomerTestimonials() {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isFading, setIsFading] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const activeTesti = testimonialsData[activeIndex];
  const otherStories = testimonialsData
    .map((item, idx) => ({ item, idx }))
    .filter(({ idx }) => idx !== activeIndex);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveVideo(null);
    };
    if (activeVideo) {
      window.addEventListener("keydown", handleEsc);
    }
    return () => window.removeEventListener("keydown", handleEsc);
  }, [activeVideo]);

  const handleSelectStory = (idx: number) => {
    if (idx === activeIndex) return;
    setIsFading(true);
    setTimeout(() => {
      setActiveIndex(idx);
      setIsFading(false);
    }, 180);
  };

  const openVideoModal = (youtubeId: string) => {
    setActiveVideo(`https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0`);
  };

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className={cn(
        "relative w-full bg-[#EBEAE8] text-[#1A1A1A] py-10 sm:py-12 lg:py-14 overflow-x-hidden border-t border-black/10 scroll-mt-16",
        urbanist.className
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ========================================================= */}
        {/* 1. Compact Editorial Heading (Centered)                   */}
        {/* ========================================================= */}
        <div
          className={cn(
            "text-center max-w-2xl mx-auto mb-6 sm:mb-8 transition-all duration-700 ease-out",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          )}
        >
          <p className="text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.26em] text-[#8C6D32] mb-1">
            REAL STORIES. REAL HOMES.
          </p>
          <h2
            className={cn(
              "text-2xl sm:text-3xl lg:text-4xl font-light tracking-tight leading-[1.15] text-[#1A1A1A]",
              cormorant.className
            )}
          >
            What Our Happy Customers Are Saying
          </h2>
        </div>

        {/* ========================================================= */}
        {/* 2. Centered Featured Video + Story Selector               */}
        {/* ========================================================= */}
        <div
          className={cn(
            "grid grid-cols-1 lg:grid-cols-[580px_420px] lg:justify-center gap-8 lg:gap-12 xl:gap-14 items-start transition-all duration-700 delay-150 ease-out",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          )}
        >
          {/* LEFT: Centered Compact Cinematic 16:9 Video + Featured Story */}
          <div
            className={cn(
              "min-w-0 w-full max-w-[580px] mx-auto transition-opacity duration-300 ease-out",
              isFading ? "opacity-0" : "opacity-100"
            )}
          >
            {/* 16:9 Cinema Video Frame */}
            <div
              onClick={() => openVideoModal(activeTesti.youtubeId)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  openVideoModal(activeTesti.youtubeId);
                }
              }}
              aria-label={`Play featured customer story from ${activeTesti.name}`}
              className="relative aspect-video w-full overflow-hidden bg-black group cursor-pointer"
            >
              <img
                src={`https://img.youtube.com/vi/${activeTesti.youtubeId}/hqdefault.jpg`}
                alt={`${activeTesti.name} — ${activeTesti.project}`}
                className="w-full h-full object-cover opacity-90 scale-[1.03] transition-transform duration-700 ease-out group-hover:scale-[1.08]"
              />

              {/* Subtle Bottom Dark Vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

              {/* Centered Circular Play Control */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex items-center justify-center">
                <span className="w-14 h-14 sm:w-16 sm:h-16 rounded-full border border-white/40 bg-white/15 backdrop-blur-sm flex items-center justify-center transition-all duration-500 ease-out group-hover:scale-110 group-hover:border-[#C9A96E]">
                  <span className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#FAF7F2] text-[#151515] flex items-center justify-center shadow-2xl transition-colors duration-300 group-hover:bg-[#C9A96E]">
                    <Play className="w-4 h-4 sm:w-5 sm:h-5 fill-current ml-0.5" />
                  </span>
                </span>
              </div>
            </div>

            {/* Selected Customer Highlighted with Subtle Champagne-Gold Line & Indicator */}
            <div className="mt-4 sm:mt-5 max-w-[580px] border-l-2 border-[#9E7D3B] pl-4 sm:pl-5">
              <blockquote
                className={cn(
                  "text-base sm:text-lg lg:text-[21px] font-light italic leading-[1.4] text-[#1A1A1A]/90 max-w-3xl",
                  cormorant.className
                )}
              >
                &ldquo;{activeTesti.quote}&rdquo;
              </blockquote>

              <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="w-2 h-2 rounded-full bg-[#9E7D3B] shrink-0"
                  />
                  <div>
                    <div className="text-sm font-medium text-[#1A1A1A] tracking-wide">
                      {activeTesti.name}
                    </div>
                    <div className="text-xs text-stone-600 font-light">
                      <span className="text-[#8C6D32] font-medium">{activeTesti.project}</span>
                      <span className="mx-2 text-black/25">/</span>
                      <span>{activeTesti.location}</span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => openVideoModal(activeTesti.youtubeId)}
                  className="group/btn inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[#8C6D32] hover:text-[#1A1A1A] transition-colors cursor-pointer"
                >
                  <Play className="w-3 h-3 fill-current transition-transform duration-300 group-hover/btn:scale-110" />
                  <span>Watch Story</span>
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT (~35%): Vertical Stack (Desktop) / Compact Horizontal Scroll (Mobile) */}
          <aside className="min-w-0">
            <div className="flex flex-row lg:flex-col gap-4 lg:gap-0 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 lg:divide-y lg:divide-black/10 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {otherStories.map(({ item, idx }) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectStory(idx)}
                  aria-label={`Select customer story by ${item.name}`}
                  className="group w-[250px] sm:w-[270px] lg:w-full shrink-0 lg:shrink text-left flex flex-col lg:flex-row lg:items-center gap-3 lg:gap-4 py-0 lg:py-3.5 lg:first:pt-0 border border-black/10 lg:border-0 p-3 lg:p-0 bg-[#E3E1DE] lg:bg-transparent hover:border-[#8C6D32]/60 transition-colors duration-300 cursor-pointer"
                >
                  {/* Small Landscape Thumbnail */}
                  <div className="relative w-full lg:w-32 xl:w-36 aspect-video shrink-0 overflow-hidden bg-black">
                    <img
                      src={`https://img.youtube.com/vi/${item.youtubeId}/hqdefault.jpg`}
                      alt={`${item.name} — ${item.project}`}
                      className="w-full h-full object-cover opacity-90 scale-[1.15] transition-all duration-500 ease-out group-hover:scale-[1.22] group-hover:opacity-100"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/5 transition-colors" />
                    <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-[#FAF7F2]/90 text-[#151515] flex items-center justify-center shadow-sm transition-all duration-300 group-hover:scale-110 group-hover:bg-[#C9A96E]">
                      <Play className="w-2.5 h-2.5 fill-current ml-0.5" />
                    </span>
                  </div>

                  {/* Customer Name, Project & Location */}
                  <div className="min-w-0 flex-1">
                    <h3
                      className={cn(
                        "text-base lg:text-lg font-normal text-[#1A1A1A] group-hover:text-[#8C6D32] transition-colors leading-snug truncate",
                        cormorant.className
                      )}
                    >
                      {item.name}
                    </h3>
                    <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#8C6D32] mt-0.5 truncate">
                      {item.project}
                    </p>
                    <p className="text-xs text-stone-600 font-light mt-0.5 truncate">
                      {item.location}
                    </p>
                  </div>
                </button>
              ))}
            </div>

            {/* Watch More Video Reviews CTA at the end of the 3 stories */}
            <div className="mt-4 pt-4 border-t border-black/10">
              <a
                href="https://www.youtube.com/@StepsStonePromoters"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-between w-full text-xs font-medium uppercase tracking-[0.2em] text-[#1A1A1A] hover:text-[#8C6D32] transition-colors"
              >
                <span>Watch More Video Reviews</span>
                <ArrowUpRight className="w-4 h-4 text-[#8C6D32] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </aside>
        </div>
      </div>

      {/* ========================================================= */}
      {/* 4. Functional YouTube Video Modal                         */}
      {/* ========================================================= */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="relative w-full max-w-4xl bg-black border border-white/15 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveVideo(null)}
              className="absolute top-3.5 right-3.5 z-10 w-10 h-10 rounded-full bg-black/60 hover:bg-white text-white hover:text-[#151515] border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Close Video Modal"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="aspect-video w-full">
              <iframe
                src={activeVideo}
                title="StepsStone Customer Video Testimonial"
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export { CustomerTestimonials };
