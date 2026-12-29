"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Sparkles,
  Building2,
  MessageSquare,
  LayoutGrid,
} from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Emaar-style fixed 5-tab mobile bottom navigation bar (< lg screens only).
 */
export function MobileBottomNav() {
  const pathname = usePathname();

  const items = [
    {
      label: "HOME",
      href: "/",
      Icon: Home,
      isActive: pathname === "/",
    },
    {
      label: "LAUNCHES",
      href: "/#newly-launched",
      Icon: Sparkles,
      isActive: false,
    },
    {
      label: "PROJECTS",
      href: "/#property-directory",
      Icon: Building2,
      isActive:
        pathname.startsWith("/plots") ||
        pathname.startsWith("/apartments") ||
        pathname.startsWith("/senior-living"),
    },
    {
      label: "ENQUIRE",
      href: "/schedule-visit",
      Icon: MessageSquare,
      isActive: pathname.startsWith("/schedule-visit") || pathname.startsWith("/contact"),
    },
    {
      label: "MORE",
      href: "#menu",
      Icon: LayoutGrid,
      isActive: false,
    },
  ];

  return (
    <nav
      aria-label="Mobile quick navigation"
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-white/15 bg-[#0f0f0e]/95 backdrop-blur-md text-white pb-[env(safe-area-inset-bottom)]"
    >
      <ul className="grid grid-cols-5 h-[62px] items-center">
        {items.map(({ label, href, Icon, isActive }) => (
          <li key={label} className="h-full">
            <Link
              href={href}
              className={cn(
                "relative flex h-full w-full flex-col items-center justify-center gap-1 transition-colors",
                isActive
                  ? "text-white"
                  : "text-white/65 hover:text-white active:text-[#ed843d]"
              )}
            >
              {isActive && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-3 top-1 bottom-1 rounded-md bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.22)_0%,transparent_72%)]"
                />
              )}
              <Icon className="relative z-10 h-[18px] w-[18px]" strokeWidth={1.6} />
              <span className="relative z-10 text-[9px] font-medium tracking-[0.1em] uppercase leading-none">
                {label}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
