"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Tenor_Sans, Source_Sans_3, Urbanist } from "next/font/google";
import { MapPin, X, ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { ongoingProjects, Project } from "@/data/site-data";
import { cn } from "@/lib/utils";

const tenorSans = Tenor_Sans({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-tenor",
  display: "swap",
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-source-sans",
  display: "swap",
});

const urbanist = Urbanist({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-urbanist-intro",
  display: "swap",
});

const DISPLAY_FONT_STYLE: React.CSSProperties = {
  fontFamily:
    'Optima, "Optima Nova", var(--font-tenor), Candara, "Trebuchet MS", sans-serif',
};

const LEAD_HOLD_MS = 2500;

interface ProjectMediaImage {
  src: string;
  alt: string;
  caption: string;
}

interface OngoingMediaConfig {
  slug: string;
  displayLocation: string;
  propertyType: string;
  areaOrRateLabel: string;
  areaOrRateValue: string;
  images: [ProjectMediaImage, ProjectMediaImage, ProjectMediaImage];
  video: {
    src: string;
    poster: string;
    youtubeId?: string;
    title: string;
    subtitle: string;
  };
}

const ONGOING_SHOWCASE_MEDIA: OngoingMediaConfig[] = [
  {
    slug: "viraam-2",
    displayLocation: "Kattupakkam, Porur, Chennai",
    propertyType: "2 & 3 BHK Apartments",
    areaOrRateLabel: "Area",
    areaOrRateValue: "~2 Acres",
    images: [
      {
        src: "/images/projects/viraam-2.webp",
        alt: "StepsStone Viraam 2 — architectural apartment facade at Kattupakkam, Porur",
        caption: "Contemporary Stilt + 5 architectural elevation with landscaped frontage",
      },
      {
        src: "/images/projects/viraam-2-courtyard.webp",
        alt: "StepsStone Viraam 2 — central courtyard, kids pool and recreation deck",
        caption: "Thoughtfully designed podium courtyard with kids play court and seating",
      },
      {
        src: "/images/projects/viraam-2-terrace.webp",
        alt: "StepsStone Viraam 2 — evening rooftop terrace lounge and pergola",
        caption: "Rooftop evening terrace lounge designed for relaxed community gatherings",
      },
    ],
    video: {
      src: "/videos/viraam-2.webm",
      poster: "/images/projects/viraam-2-film-cover.webp",
      youtubeId: "oEZ7B7VpsQg",
      title: "StepsStone Viraam Phase 2 — Walkthrough",
      subtitle: "Explore the 2 & 3 BHK smart apartments at Kattupakkam, Porur.",
    },
  },
  {
    slug: "secret-auraa",
    displayLocation: "Nemmeli – Kovalam, ECR, Chennai",
    propertyType: "Villa Plots",
    areaOrRateLabel: "Rate",
    areaOrRateValue: "₹3,750 – ₹3,990/sq.ft",
    images: [
      {
        src: "/images/projects/secret-auraa.webp",
        alt: "StepsStone Secret Auraa — coastal villa plots overlooking the East Coast Road shoreline",
        caption: "Coastal villa plotted enclave minutes from Nemmeli & Covelong Beach",
      },
      {
        src: "/images/projects/secret-auraa-entrance.webp",
        alt: "StepsStone Secret Auraa — gated entrance portal and palm-lined avenue",
        caption: "Grand gated entrance archway leading into tree-lined residential avenues",
      },
      {
        src: "/images/projects/secret-auraa-aerial.webp",
        alt: "StepsStone Secret Auraa — panoramic ECR aerial layout view",
        caption: "Panoramic aerial perspective surrounded by lush coastal greenery",
      },
    ],
    video: {
      src: "/videos/secret-auraa.webm",
      poster: "/images/projects/secret-auraa-film-cover.webp",
      title: "StepsStone Secret Auraa — Project Film",
      subtitle:
        "Coastal villa plots along East Coast Road, Nemmeli – Kovalam. Schedule a guided site tour.",
    },
  },
  {
    slug: "one-aaero",
    displayLocation: "Sunguvarchatram, Chennai",
    propertyType: "Residential Plots",
    areaOrRateLabel: "Rate",
    areaOrRateValue: "₹2,290/sq.ft",
    images: [
      {
        src: "/images/projects/one-aero.webp",
        alt: "StepsStone One Aaero — aerial masterplan of residential plots at Sunguvarchatram",
        caption: "Master-planned gated layout along the Chennai–Bengaluru growth corridor",
      },
      {
        src: "/images/projects/one-aaero-court.webp",
        alt: "StepsStone One Aaero — outdoor sports court and paved pedestrian avenue",
        caption: "Dedicated outdoor recreation court and manicured walking promenades",
      },
      {
        src: "/images/projects/one-aaero-garden.webp",
        alt: "StepsStone One Aaero — landscaped community park and seating walkway",
        caption: "Lush green community gardens framed by wide blacktop internal roads",
      },
    ],
    video: {
      src: "/videos/one-aaero.webm",
      poster: "/images/projects/one-aaero-film-cover.webp",
      title: "StepsStone One Aaero — Project Film",
      subtitle:
        "CMDA/DTCP-planned gated residential plots along the Sunguvarchatram corridor.",
    },
  },
];

interface ShowcaseEntry {
  project: Project;
  media: OngoingMediaConfig;
}

interface LightboxState {
  projectName: string;
  images: ProjectMediaImage[];
  index: number;
}

interface VideoModalState {
  title: string;
  subtitle: string;
  videoSrc: string;
  poster: string;
  projectHref: string;
  embedUrl?: string;
}

function formatStartingPrice(startingPrice?: string): string | null {
  if (!startingPrice || startingPrice.toLowerCase().includes("request")) {
    return null;
  }
  return startingPrice.replace(/^from\s+/i, "");
}

interface ProjectShowcaseBlockProps {
  entry: ShowcaseEntry;
  index: number;
  onOpenLightbox: (projectName: string, images: ProjectMediaImage[], imgIndex: number) => void;
  onOpenVideo: (projectSlug: string, video: OngoingMediaConfig["video"]) => void;
}

const ProjectShowcaseBlock: React.FC<ProjectShowcaseBlockProps> = ({
  entry,
  index,
  onOpenLightbox,
  onOpenVideo,
}) => {
  const { project, media } = entry;
  const isReversed = index % 2 === 1;
  const blockRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [hasEntered, setHasEntered] = useState(false);
  // Start expanded across all 4 collage slots for 2.5s on scroll-in, then settle into slot 4
  const [isLead, setIsLead] = useState(true);

  useEffect(() => {
    const el = blockRef.current;
    if (!el) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let shrinkTimer: ReturnType<typeof setTimeout> | undefined;

    const observer = new IntersectionObserver(
      ([item]) => {
        if (!item.isIntersecting) return;
        setHasEntered(true);
        videoRef.current?.play().catch(() => {});

        if (prefersReducedMotion) {
          setIsLead(false);
        } else {
          shrinkTimer = setTimeout(() => {
            setIsLead(false);
          }, LEAD_HOLD_MS);
        }
        observer.disconnect();
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (shrinkTimer) clearTimeout(shrinkTimer);
    };
  }, []);

  // Ensure continuous muted playback cleanly
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = true;
    v.play().catch(() => {});
  }, []);

  const categoryLabel =
    project.category === "apartments"
      ? "APARTMENTS"
      : project.category === "senior-living"
        ? "SENIOR LIVING"
        : "RESIDENTIAL PLOTS";
  const formattedPrice = formatStartingPrice(project.startingPrice);

  const keyDetails = [
    { label: media.areaOrRateLabel, value: project.totalArea || media.areaOrRateValue },
    { label: "Total Units", value: project.totalUnits || "Multiple Phases" },
    {
      label: project.category === "apartments" ? "Apartment Size" : "Plot Size",
      value: project.unitSizes || "Custom Sizes",
    },
    { label: "Type", value: media.propertyType },
  ];

  const tileRevealTransition =
    "transition-[opacity,transform] duration-[1000ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none";

  return (
    <article
      ref={blockRef}
      className={cn(
        "grid grid-cols-1 gap-8 sm:gap-10 lg:gap-16 xl:gap-[90px] items-center transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0",
        isReversed
          ? "lg:grid-cols-[minmax(19rem,0.82fr)_minmax(0,1.65fr)]"
          : "lg:grid-cols-[minmax(0,1.65fr)_minmax(19rem,0.82fr)]",
        hasEntered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      )}
    >
      {/* ========================================================= */}
      {/* 4-Media Mosaic Stage: Video plays full-size 2.5s on scroll*/}
      {/* then smoothly shrinks into bottom-right slot and loops    */}
      {/* ========================================================= */}
      <div
        className={cn(
          "min-w-0 order-1",
          isReversed ? "lg:order-2" : "lg:order-1"
        )}
      >
        <div
          className="relative w-full aspect-[1.28/1] sm:aspect-[1.48/1] overflow-hidden"
          data-mosaic-stage={project.slug}
          data-is-lead={isLead ? "true" : "false"}
        >
          {/* Tile 01 (Top Left, 58% x 38%) */}
          <button
            type="button"
            onClick={() => onOpenLightbox(project.name, media.images, 0)}
            aria-label={`View photo 1 for ${project.name}`}
            style={{
              left: 0,
              top: 0,
              width: "calc(58% - 4px)",
              height: "calc(38% - 4px)",
            }}
            className="group absolute overflow-hidden bg-[#DFDDD9] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111112]"
          >
            <Image
              src={media.images[0].src}
              alt={media.images[0].alt}
              fill
              sizes="(max-width: 1024px) 58vw, 520px"
              priority={index === 0}
              style={{ transitionDelay: isLead ? "0ms" : "250ms" }}
              className={cn(
                "object-cover group-hover:scale-[1.035]",
                tileRevealTransition,
                isLead ? "opacity-0 translate-y-6 scale-[1.05]" : "opacity-100 translate-y-0 scale-100"
              )}
            />
          </button>

          {/* Tile 02 (Top Right, 42% x 38%) */}
          <button
            type="button"
            onClick={() => onOpenLightbox(project.name, media.images, 1)}
            aria-label={`View photo 2 for ${project.name}`}
            style={{
              left: "calc(58% + 4px)",
              top: 0,
              width: "calc(42% - 4px)",
              height: "calc(38% - 4px)",
            }}
            className="group absolute overflow-hidden bg-[#DFDDD9] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111112]"
          >
            <Image
              src={media.images[1].src}
              alt={media.images[1].alt}
              fill
              sizes="(max-width: 1024px) 42vw, 380px"
              style={{ transitionDelay: isLead ? "0ms" : "400ms" }}
              className={cn(
                "object-cover group-hover:scale-[1.035]",
                tileRevealTransition,
                isLead ? "opacity-0 translate-y-6 scale-[1.05]" : "opacity-100 translate-y-0 scale-100"
              )}
            />
          </button>

          {/* Tile 03 (Bottom Left, 28% x 62%) */}
          <button
            type="button"
            onClick={() => onOpenLightbox(project.name, media.images, 2)}
            aria-label={`View photo 3 for ${project.name}`}
            style={{
              left: 0,
              top: "calc(38% + 4px)",
              width: "calc(28% - 4px)",
              height: "calc(62% - 4px)",
            }}
            className="group absolute overflow-hidden bg-[#DFDDD9] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111112]"
          >
            <Image
              src={media.images[2].src}
              alt={media.images[2].alt}
              fill
              sizes="(max-width: 1024px) 28vw, 260px"
              style={{ transitionDelay: isLead ? "0ms" : "550ms" }}
              className={cn(
                "object-cover group-hover:scale-[1.04]",
                tileRevealTransition,
                isLead ? "opacity-0 translate-y-6 scale-[1.05]" : "opacity-100 translate-y-0 scale-100"
              )}
            />
          </button>

          {/* Tile 04: Continuous Video — starts 100% size for 2.5s, shrinks cleanly to Bottom Right (72% x 62%) */}
          <button
            type="button"
            onClick={() => onOpenVideo(project.slug, media.video)}
            aria-label={`Open full view for ${project.name} project film`}
            style={
              isLead
                ? { left: "0px", top: "0px", width: "100%", height: "100%", zIndex: 20 }
                : {
                    left: "calc(28% + 4px)",
                    top: "calc(38% + 4px)",
                    width: "calc(72% - 4px)",
                    height: "calc(62% - 4px)",
                    zIndex: 10,
                  }
            }
            className="group absolute overflow-hidden bg-[#111112] cursor-pointer transition-[left,top,width,height] duration-[1250ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111112]"
          >
            <video
              ref={videoRef}
              src={media.video.src}
              poster={media.video.poster}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              className="w-full h-full object-cover pointer-events-none select-none transition-transform duration-700 ease-out group-hover:scale-[1.02]"
            />
          </button>
        </div>
      </div>

      {/* ========================================================= */}
      {/* Editorial Text Block (Emaar Optima/Tenor Proportions)     */}
      {/* ========================================================= */}
      <div
        className={cn(
          "min-w-0 order-2 flex flex-col text-left lg:max-w-[445px]",
          isReversed ? "lg:order-1" : "lg:order-2"
        )}
      >
        <div className="mb-3.5">
          <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#8C6D32]">
            {categoryLabel}
          </span>
        </div>

        <h3
          style={DISPLAY_FONT_STYLE}
          className="text-[38px] sm:text-[46px] lg:text-[55px] font-normal tracking-[-0.01em] leading-[1.05] text-[#111112]"
        >
          {project.name}
        </h3>

        <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13.5px] text-[#111112]/70 font-normal">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-[#8C6D32] shrink-0" />
            <span>{media.displayLocation}</span>
          </span>
          {formattedPrice && (
            <>
              <span className="text-[#111112]/25">·</span>
              <span className="font-medium text-[#111112]">
                Starting from {formattedPrice}
              </span>
            </>
          )}
        </div>

        <p className="mt-4 text-[15.5px] leading-[1.85] text-[#111112]/75 font-normal">
          {project.description}
        </p>

        <dl className="mt-6 pt-5 border-t border-black/10 grid grid-cols-2 gap-x-6 gap-y-3.5">
          {keyDetails.map((detail) => (
            <div key={detail.label}>
              <dt className="text-[10.5px] uppercase tracking-[0.2em] text-[#111112]/50 font-medium">
                {detail.label}
              </dt>
              <dd className="mt-0.5 text-[14px] font-normal text-[#111112]">
                {detail.value}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-8">
          <Link
            href={`/project/${project.slug}`}
            className="group inline-flex items-center gap-4 text-[11px] font-medium uppercase tracking-[0.24em] text-[#111112] hover:text-[#8C6D32] transition-colors"
          >
            <span className="w-10 h-px bg-[#111112] transition-all duration-300 group-hover:w-16 group-hover:bg-[#8C6D32]" />
            <span>Discover Project</span>
          </Link>
        </div>
      </div>
    </article>
  );
};

const EYEBROW_CHARS = "ONGOING PROJECTS".split("");

const DESCRIPTION_LINES = [
  "Explore thoughtfully planned homes and",
  "residential communities by StepsStone, where",
  "location, quality and long-term value come together.",
];

/**
 * Editorial scroll-triggered opening title for the Ongoing Developments section.
 */
const OngoingIntro: React.FC = () => {
  const introRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = introRef.current;
    if (!el) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setInView(true);
        observer.disconnect();
      },
      { threshold: prefersReducedMotion ? 0.01 : 0.05 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const wordTransition =
    "inline-block transition-[opacity,transform,filter] duration-[950ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 motion-reduce:blur-none";

  return (
    <div
      ref={introRef}
      data-ongoing-intro="true"
      data-intro-revealed={inView ? "true" : "false"}
      className="relative mb-12 sm:mb-16 lg:mb-20 pt-2 sm:pt-4"
    >
      {/* Subtle Ambient Warm Light & Oversized Watermark Typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute -top-10 -right-8 sm:-right-4 lg:right-0 -bottom-4 left-0 overflow-hidden"
      >
        <div
          className={cn(
            "absolute -top-16 right-[-8%] w-[520px] sm:w-[760px] h-[340px] sm:h-[460px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(201,169,110,0.16)_0%,rgba(201,169,110,0.05)_45%,transparent_72%)] transition-all duration-[1800ms] ease-out motion-reduce:transition-none",
            inView ? "opacity-100 translate-x-0 scale-100" : "opacity-0 translate-x-8 scale-95"
          )}
        />
        <span
          style={DISPLAY_FONT_STYLE}
          className={cn(
            "hidden md:block absolute right-0 top-1/2 -translate-y-1/2 text-[140px] lg:text-[210px] xl:text-[250px] font-normal uppercase tracking-[0.06em] leading-none text-[#111112]/[0.032] transition-all duration-[1600ms] delay-200 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
            inView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
          )}
        >
          SPACES
        </span>
      </div>

      <div className="relative z-10">
        {/* 1. Letter-by-Letter Animated Eyebrow + Expanding Gold Rule */}
        <div className="flex items-center gap-3.5 sm:gap-5 mb-6 sm:mb-7">
          <span
            aria-hidden="true"
            className={cn(
              "w-1.5 h-1.5 rotate-45 bg-[#8C6D32] shrink-0 transition-all duration-700 ease-out motion-reduce:transition-none",
              inView ? "opacity-100 scale-100" : "opacity-0 scale-0"
            )}
          />
          <p
            style={{ fontFamily: "var(--font-urbanist-intro), sans-serif" }}
            aria-label="ONGOING PROJECTS"
            className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.26em] text-[#8C6D32]"
          >
            {EYEBROW_CHARS.map((char, idx) => (
              <span
                key={`${char}-${idx}`}
                aria-hidden="true"
                style={{ transitionDelay: `${80 + idx * 24}ms` }}
                className={cn(
                  "inline-block transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0",
                  inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
                )}
              >
                {char === " " ? "\u00A0" : char}
              </span>
            ))}
          </p>
          <span
            aria-hidden="true"
            className={cn(
              "h-px flex-1 max-w-[140px] sm:max-w-[220px] bg-gradient-to-r from-[#8C6D32]/80 via-[#C9A96E]/60 to-transparent origin-left transition-transform duration-[1100ms] delay-[360ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none motion-reduce:scale-x-100",
              inView ? "scale-x-100" : "scale-x-0"
            )}
          />
        </div>

        {/* 2. Editorial Grid: Dominant Serif Headline + Urbanist Staggered Description */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-end">
          <div className="lg:col-span-7">
            <h2
              style={DISPLAY_FONT_STYLE}
              className="text-[40px] sm:text-[58px] lg:text-[72px] xl:text-[82px] font-normal tracking-[-0.02em] leading-[1.03] text-[#111112]"
            >
              <span
                style={{ transitionDelay: "160ms" }}
                className={cn(
                  wordTransition,
                  "mr-[0.26em]",
                  inView ? "opacity-100 translate-y-0 blur-0" : "opacity-0 translate-y-6 blur-[6px]"
                )}
              >
                Discover
              </span>
              <span
                style={{ transitionDelay: "330ms" }}
                className={cn(
                  wordTransition,
                  "mr-[0.26em]",
                  inView ? "opacity-100 translate-y-0 blur-0" : "opacity-0 translate-y-6 blur-[6px]"
                )}
              >
                Spaces
              </span>
              <br className="hidden sm:block" />
              <span
                style={{ transitionDelay: "510ms" }}
                className={cn(
                  wordTransition,
                  "mr-[0.26em]",
                  inView ? "opacity-100 translate-y-0 blur-0" : "opacity-0 translate-y-6 blur-[6px]"
                )}
              >
                That Inspire
              </span>
              <span
                style={{ transitionDelay: "700ms" }}
                className={cn(
                  wordTransition,
                  "relative text-[#111112]",
                  inView ? "opacity-100 translate-y-0 blur-0" : "opacity-0 translate-y-9 blur-[6px]"
                )}
              >
                Living
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute left-0 -bottom-1 sm:-bottom-2 h-[1.5px] w-full bg-gradient-to-r from-[#8C6D32] via-[#C9A96E] to-[#8C6D32]/20 origin-left transition-transform duration-[1150ms] delay-[860ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none motion-reduce:scale-x-100",
                    inView ? "scale-x-100" : "scale-x-0"
                  )}
                />
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5 lg:pb-1 lg:pl-4">
            <p
              style={{ fontFamily: "var(--font-urbanist-intro), sans-serif" }}
              className="text-[15.5px] sm:text-[16px] lg:text-[16.5px] text-[#111112]/75 font-normal leading-[1.82] max-w-[520px]"
            >
              {DESCRIPTION_LINES.map((line, idx) => (
                <span
                  key={line}
                  style={{ transitionDelay: `${820 + idx * 140}ms` }}
                  className={cn(
                    "inline sm:block transition-[opacity,transform] duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0",
                    inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                  )}
                >
                  {line}
                  {idx < DESCRIPTION_LINES.length - 1 ? " " : ""}
                </span>
              ))}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export const NewlyLaunchedSection: React.FC = () => {
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);
  const [videoModal, setVideoModal] = useState<VideoModalState | null>(null);

  const showcaseEntries: ShowcaseEntry[] = ONGOING_SHOWCASE_MEDIA.reduce<ShowcaseEntry[]>(
    (acc, media) => {
      const match = ongoingProjects.find((p) => p.slug === media.slug);
      if (match) acc.push({ project: match, media });
      return acc;
    },
    []
  );

  useEffect(() => {
    if (!lightbox && !videoModal) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightbox(null);
        setVideoModal(null);
      } else if (lightbox && e.key === "ArrowRight") {
        setLightbox((prev) =>
          prev ? { ...prev, index: (prev.index + 1) % prev.images.length } : null
        );
      } else if (lightbox && e.key === "ArrowLeft") {
        setLightbox((prev) =>
          prev
            ? {
                ...prev,
                index: (prev.index - 1 + prev.images.length) % prev.images.length,
              }
            : null
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightbox, videoModal]);

  const openLightbox = (
    projectName: string,
    images: ProjectMediaImage[],
    imgIndex: number
  ) => {
    setVideoModal(null);
    setLightbox({ projectName, images, index: imgIndex });
  };

  const openVideoModal = (
    projectSlug: string,
    video: OngoingMediaConfig["video"]
  ) => {
    setLightbox(null);
    setVideoModal({
      title: video.title,
      subtitle: video.subtitle,
      videoSrc: video.src,
      poster: video.poster,
      projectHref: `/project/${projectSlug}`,
      embedUrl: video.youtubeId
        ? `https://www.youtube.com/embed/${video.youtubeId}?autoplay=1&rel=0`
        : undefined,
    });
  };

  return (
    <section
      id="newly-launched"
      className={cn(
        "relative w-full bg-[#EBEAE8] text-[#111112] pt-14 sm:pt-16 lg:pt-20 pb-12 sm:pb-14 lg:pb-16 border-t border-black/10 overflow-x-hidden scroll-mt-16",
        tenorSans.variable,
        sourceSans.variable,
        urbanist.variable,
        sourceSans.className
      )}
    >
      <div className="max-w-[1472px] mx-auto px-5 sm:px-8 lg:px-14">
        {/* ========================================================= */}
        {/* Animated Section Introduction                             */}
        {/* ========================================================= */}
        <OngoingIntro />

        {/* ========================================================= */}
        {/* Three Alternating Zigzag Project Showcases                */}
        {/* ========================================================= */}
        <div className="space-y-16 sm:space-y-20 lg:space-y-24">
          {showcaseEntries.map((entry, idx) => (
            <ProjectShowcaseBlock
              key={entry.project.id}
              entry={entry}
              index={idx}
              onOpenLightbox={openLightbox}
              onOpenVideo={openVideoModal}
            />
          ))}
        </div>

        {/* ========================================================= */}
        {/* Final Closing CTA                                         */}
        {/* ========================================================= */}
        <div className="mt-14 sm:mt-16 lg:mt-20 text-center max-w-2xl mx-auto">
          <h3
            style={DISPLAY_FONT_STYLE}
            className="text-3xl sm:text-4xl lg:text-[44px] font-normal tracking-[-0.01em] leading-[1.12] text-[#111112]"
          >
            Find the Right Space for Your Future
          </h3>
          <p className="mt-3.5 text-[15.5px] text-[#111112]/75 font-normal leading-[1.8]">
            Explore all our ongoing developments and discover a place that feels like yours.
          </p>
          <div className="mt-8">
            <Link
              href="/plots"
              className="group inline-flex items-center gap-3 px-9 py-4 border border-[#111112] text-[#111112] hover:bg-[#111112] hover:text-white text-[11px] font-medium uppercase tracking-[0.2em] transition-colors duration-300"
            >
              <span>View All Projects</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>

      {/* ========================================================= */}
      {/* Full-Screen Gallery Lightbox Modal                        */}
      {/* ========================================================= */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-black/92 backdrop-blur-md flex flex-col justify-between p-4 sm:p-8"
          onClick={() => setLightbox(null)}
        >
          <div
            className="flex items-center justify-between text-white max-w-6xl w-full mx-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <span className="text-[10px] uppercase tracking-[0.22em] text-[#C9A96E] block">
                0{lightbox.index + 1} / 0{lightbox.images.length}
              </span>
              <h4
                style={DISPLAY_FONT_STYLE}
                className="text-xl sm:text-2xl font-normal text-white"
              >
                {lightbox.projectName}
              </h4>
            </div>
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Close Gallery Lightbox"
              className="w-10 h-10 rounded-full border border-white/25 bg-white/5 hover:bg-white hover:text-black flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div
            className="relative max-w-5xl w-full mx-auto my-auto flex items-center justify-center gap-3 sm:gap-6"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() =>
                setLightbox((prev) =>
                  prev
                    ? {
                        ...prev,
                        index: (prev.index - 1 + prev.images.length) % prev.images.length,
                      }
                    : null
                )
              }
              aria-label="Previous photo"
              className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 rounded-full border border-white/25 bg-black/50 hover:bg-white hover:text-black text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="relative w-full aspect-[16/10] bg-neutral-950 overflow-hidden border border-white/10">
              <Image
                key={lightbox.images[lightbox.index].src}
                src={lightbox.images[lightbox.index].src}
                alt={lightbox.images[lightbox.index].alt}
                fill
                sizes="(max-width: 1024px) 85vw, 1024px"
                className="object-contain"
              />
            </div>

            <button
              type="button"
              onClick={() =>
                setLightbox((prev) =>
                  prev
                    ? { ...prev, index: (prev.index + 1) % prev.images.length }
                    : null
                )
              }
              aria-label="Next photo"
              className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 rounded-full border border-white/25 bg-black/50 hover:bg-white hover:text-black text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <div
            className="max-w-5xl w-full mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-xs sm:text-sm text-stone-300 font-light text-center sm:text-left">
              {lightbox.images[lightbox.index].caption}
            </p>
            <div className="flex items-center gap-2">
              {lightbox.images.map((thumb, idx) => (
                <button
                  key={thumb.src}
                  type="button"
                  onClick={() => setLightbox((prev) => (prev ? { ...prev, index: idx } : null))}
                  aria-label={`Jump to photo ${idx + 1}`}
                  className={cn(
                    "relative w-14 h-9 overflow-hidden border transition-all cursor-pointer",
                    lightbox.index === idx
                      ? "border-[#C9A96E] opacity-100 scale-105"
                      : "border-white/20 opacity-50 hover:opacity-90"
                  )}
                >
                  <Image src={thumb.src} alt="" fill sizes="64px" className="object-cover" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* Expanded Walkthrough Video Modal                          */}
      {/* ========================================================= */}
      {videoModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/92 backdrop-blur-md"
          onClick={() => setVideoModal(null)}
        >
          <div
            className="relative w-full max-w-5xl bg-black border border-white/15 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10">
              <span
                style={DISPLAY_FONT_STYLE}
                className="text-lg font-normal text-white truncate pr-4"
              >
                {videoModal.title}
              </span>
              <button
                type="button"
                onClick={() => setVideoModal(null)}
                aria-label="Close Video Modal"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white text-white hover:text-[#151515] flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="relative aspect-video w-full bg-neutral-950">
              {videoModal.embedUrl ? (
                <iframe
                  src={videoModal.embedUrl}
                  title={videoModal.title}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <video
                  src={videoModal.videoSrc}
                  poster={videoModal.poster}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="w-full h-full object-cover"
                />
              )}
            </div>
            <div className="px-5 py-3.5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 bg-[#111112]">
              <p className="text-xs sm:text-sm text-stone-300 font-light">
                {videoModal.subtitle}
              </p>
              <div className="flex items-center gap-3">
                <Link
                  href="/schedule-visit"
                  onClick={() => setVideoModal(null)}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-[#C9A96E] hover:bg-white text-[#111112] text-[11px] font-medium uppercase tracking-[0.18em] transition-colors"
                >
                  <span>Schedule Tour</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href={videoModal.projectHref}
                  onClick={() => setVideoModal(null)}
                  className="inline-flex items-center gap-2 px-4 py-2 border border-white/30 hover:border-white text-white text-[11px] font-medium uppercase tracking-[0.18em] transition-colors"
                >
                  <span>Project Details</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
