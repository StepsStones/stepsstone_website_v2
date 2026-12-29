"use client";

import React, { useRef, useEffect } from "react";
import { Cinzel } from "next/font/google";

const heroTitle = Cinzel({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

interface HeroProps {
  videoSrc?: string;
  className?: string;
}

export const Hero: React.FC<HeroProps> = ({
  videoSrc = "/hero-video.mp4",
  className,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => { });
    }
  }, []);

  return (
    <section
      aria-label="StepsStone Hero"
      className={`relative w-full h-screen min-h-[100svh] overflow-hidden flex items-center justify-center select-none ${className || ""
        }`}
    >
      {/* 1. Full-Screen Background Video (Landscape 100vh, clear & high quality) */}
      <video
        ref={videoRef}
        src={videoSrc}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none"
      />

      {/* 2. Subtle dark overlay + soft radial gradient behind text */}
      <div
        className="absolute inset-0 bg-black/30 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.4)_0%,transparent_70%)] pointer-events-none"
        aria-hidden="true"
      />

      {/* 3. Hero Center Text - Shifted slightly up */}
      <div className="relative z-10 max-w-4xl w-full mx-auto px-4 text-center text-white flex flex-col items-center justify-center pt-6 sm:pt-8 md:pt-10 -translate-y-4 sm:-translate-y-6 md:-translate-y-8">
        {/* Top Subheading in clean sans-serif with responsive letter-spacing */}
        <p className="text-[10px] sm:text-xs md:text-sm [font-family:ui-sans-serif,system-ui,sans-serif] tracking-[0.16em] sm:tracking-[0.22em] md:tracking-[0.3em] uppercase text-white/95 font-[300] mb-3 sm:mb-4 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
          A LIFE, BEAUTIFULLY CONSIDERED.
        </p>

        {/* Main Headline: Cinzel font class applied ONLY to this element */}
        <h1
          className={`${heroTitle.className} text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-normal uppercase tracking-[0.12em] sm:tracking-[0.18em] md:tracking-[0.25em] text-[#FFFFFF] leading-snug`}
          style={{
            textShadow: "0 2px 12px rgba(0, 0, 0, 0.45)",
          }}
        >
          <span className="block">APARTMENTS</span>
          <span className="block mt-1 sm:mt-1.5">AND PLOTS</span>
        </h1>

        {/* Bottom Subheading in clean sans-serif with responsive letter-spacing */}
        <p className="text-[10px] sm:text-xs md:text-sm [font-family:ui-sans-serif,system-ui,sans-serif] tracking-[0.16em] sm:tracking-[0.22em] md:tracking-[0.3em] uppercase text-white/95 font-[300] mt-4 sm:mt-5 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
          PLANNED WITH CARE AND COMFORT
        </p>
      </div>
    </section>
  );
};

export default Hero;
