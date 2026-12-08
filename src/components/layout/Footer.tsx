"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Urbanist, Cormorant_Garamond } from "next/font/google";
import { ArrowUpRight } from "lucide-react";
import { companyInfo, contactInfo } from "@/data/site-data";
import { cn } from "@/lib/utils";

const urbanist = Urbanist({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});

const FOOTER_GROUPS = [
  {
    heading: "Explore Properties",
    links: [
      { label: "Ongoing Apartments", href: "/apartments/ongoing" },
      { label: "Upcoming Apartments", href: "/apartments/upcoming" },
      { label: "Completed Apartments", href: "/apartments/completed" },
      { label: "Ongoing Villa Plots", href: "/plots/ongoing" },
      { label: "Delivered Plotted Layouts", href: "/plots/completed" },
      { label: "Aalam Senior Living (Pollachi)", href: "/senior-living/ongoing" },
      { label: "Aalam Senior Living (Nemam)", href: "/senior-living/completed" },
    ],
  },
  {
    heading: "Discover StepsStone",
    links: [
      { label: "About StepsStone", href: "/about" },
      { label: "NRI Services Desk", href: "/nri" },
      { label: "Joint Venture Model", href: "/joint-venture" },
      { label: "Channel Partner Portal", href: "/channel-partner" },
      { label: "Real Estate Blog", href: "/blog" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  {
    heading: "Useful Information",
    links: [
      { label: "Schedule Site Visit", href: "/schedule-visit" },
      { label: "TNRERA Registered Projects", href: "/plots/ongoing" },
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Conditions", href: "/terms-and-conditions" },
      { label: "Disclaimer", href: "/terms-and-conditions" },
    ],
  },
];


const SOCIAL_LINKS = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/stepsstonein/",
    path: "M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/stepsstone_promoters/",
    path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z",
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@stepsstonepromoters",
    path: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/stepsstone-promoters/",
    path: "M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z",
  },
  {
    name: "X",
    href: "https://twitter.com/StepsStone_in",
    path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
  },
];

export const Footer: React.FC = () => {
  return (
    <footer
      className={cn(
        "w-full bg-[#111111] text-stone-300 border-t border-white/10 overflow-x-hidden",
        urbanist.className
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-14 sm:pt-18 pb-10">
        {/* ========================================================= */}
        {/* 2. Asymmetrical Editorial Grid                            */}
        {/*    Desktop/Tablet: Identity + Contact Left | 3 Nav Right  */}
        {/*    Mobile: Identity -> 3 Nav Groups -> Contact & Social   */}
        {/* ========================================================= */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-y-12 md:gap-x-10 lg:gap-x-16 pb-14 sm:pb-16 border-b border-white/10">
          {/* LEFT TOP (Mobile 1st): Brand Logo, Editorial Display Heading & Intro */}
          <div className="md:col-span-5 md:row-start-1 space-y-6">
            <div className="space-y-2.5">
              <Link href="/" className="inline-block focus:outline-none">
                <Image
                  src="/stepsstone-logo.webp"
                  alt="StepsStone Promoters Pvt. Ltd."
                  width={386}
                  height={65}
                  style={{ width: "auto" }}
                  className="h-7 sm:h-8 object-contain"
                />
              </Link>
              <p className="text-[10.5px] uppercase tracking-[0.24em] text-[#C9A96E] font-medium">
                {companyInfo.fullName}
              </p>
            </div>

            <h2
              className={cn(
                "text-3xl sm:text-4xl lg:text-[42px] font-light leading-[1.12] tracking-tight text-[#FAF7F2]",
                cormorant.className
              )}
            >
              Building spaces. Creating legacies.
            </h2>

            <p className="text-sm text-stone-400 font-light leading-relaxed max-w-md">
              {companyInfo.shortDescription}
            </p>
          </div>

          {/* RIGHT (Mobile 2nd): Three Compact Editorial Navigation Groups */}
          <div className="md:col-span-7 md:row-start-1 md:row-span-2 grid grid-cols-1 sm:grid-cols-3 gap-9 sm:gap-6 lg:gap-10 md:pl-4 lg:pl-8 md:border-l md:border-white/10">
            {FOOTER_GROUPS.map((group) => (
              <div key={group.heading}>
                <h3 className="text-[11px] uppercase tracking-[0.22em] text-[#C9A96E] font-medium pb-3.5 mb-4 border-b border-white/10">
                  {group.heading}
                </h3>
                <ul className="space-y-2.5">
                  {group.links.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        className="text-[13.5px] text-stone-300/90 hover:text-[#FAF7F2] hover:translate-x-0.5 inline-block transition-all duration-200 font-light leading-snug"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* LEFT BOTTOM (Mobile 3rd): Headquarters, Phones, Email & 5 Social Icons */}
          <div className="md:col-span-5 md:row-start-2 space-y-6 pt-2 md:pt-4 border-t border-white/10 md:border-t-0">
            <div className="space-y-4 text-xs sm:text-[13px] text-stone-400 font-light">
              <div>
                <span className="block text-[10px] uppercase tracking-[0.22em] text-stone-500 mb-1">
                  Headquarters
                </span>
                <p className="text-stone-300 leading-relaxed max-w-sm">
                  {contactInfo.address.full}
                </p>
              </div>

              <div className="flex flex-wrap gap-x-8 gap-y-3">
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.22em] text-stone-500 mb-1">
                    Telephone
                  </span>
                  <div className="flex flex-col space-y-0.5 text-stone-300">
                    <a
                      href={`tel:${contactInfo.phones[0].number}`}
                      className="hover:text-[#C9A96E] transition-colors"
                    >
                      {contactInfo.phones[0].number}
                    </a>
                    <a
                      href={`tel:${contactInfo.phones[1].number}`}
                      className="hover:text-[#C9A96E] transition-colors"
                    >
                      {contactInfo.phones[1].number}
                    </a>
                  </div>
                </div>

                <div>
                  <span className="block text-[10px] uppercase tracking-[0.22em] text-stone-500 mb-1">
                    Email
                  </span>
                  <a
                    href={`mailto:${contactInfo.emails[0].email}`}
                    className="text-stone-300 hover:text-[#C9A96E] transition-colors"
                  >
                    {contactInfo.emails[0].email}
                  </a>
                </div>
              </div>
            </div>

            {/* Five Social Icons in One Horizontal Row */}
            <div className="flex items-center gap-3 pt-1">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="w-9 h-9 rounded-full border border-white/15 hover:border-[#C9A96E] text-stone-300 hover:text-[#C9A96E] flex items-center justify-center transition-colors duration-200"
                >
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                    <path d={social.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* ========================================================= */}
        {/* 3. Wide Editorial Launch Updates CTA                      */}
        {/* ========================================================= */}
        <div className="py-10 sm:py-12 border-b border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h3
              className={cn(
                "text-2xl sm:text-3xl lg:text-[36px] font-light tracking-tight text-[#FAF7F2]",
                cormorant.className
              )}
            >
              Your next chapter starts here.
            </h3>
            <p className="text-xs sm:text-sm text-stone-400 font-light mt-1.5">
              Get updates on new StepsStone launches.
            </p>
          </div>

          <Link
            href="/schedule-visit"
            className="group inline-flex items-center gap-4 px-6 py-3.5 border border-[#C9A96E]/60 hover:bg-[#C9A96E] text-[#FAF7F2] hover:text-[#111111] text-xs font-medium uppercase tracking-[0.2em] transition-all duration-300 w-fit"
          >
            <span>Enquire for New Launches</span>
            <ArrowUpRight className="w-4 h-4 text-[#C9A96E] group-hover:text-[#111111] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* ========================================================= */}
        {/* 4. Copyright & Legal Links                                */}
        {/* ========================================================= */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-xs text-stone-500 font-light">
          <p>&copy; 2026 {companyInfo.fullName}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px]">
            <Link href="/plots/ongoing" className="hover:text-stone-300 transition-colors">
              TNRERA Registered Projects
            </Link>
            <Link href="/privacy-policy" className="hover:text-stone-300 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-stone-300 transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-stone-300 transition-colors">
              Disclaimer
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
