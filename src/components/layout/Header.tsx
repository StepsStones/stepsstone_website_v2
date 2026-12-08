"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Montserrat } from "next/font/google";
import { ArrowUpRight, ChevronRight, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { MegaMenuCategory } from "@/data/mega-menu-data";
import {
  DesktopPropertyMegaMenu,
  MobilePropertyMenuAccordions,
} from "@/components/layout/PropertyMegaMenu";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

interface HeaderProps {
  className?: string;
}

export const Header: React.FC<HeaderProps> = ({ className }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeMegaCategory, setActiveMegaCategory] =
    useState<MegaMenuCategory | null>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname = usePathname();

  const cancelCloseMegaMenu = useCallback(() => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const openMegaCategory = useCallback(
    (category: MegaMenuCategory) => {
      cancelCloseMegaMenu();
      setIsMenuOpen(false);
      setActiveMegaCategory(category);
    },
    [cancelCloseMegaMenu]
  );

  const scheduleCloseMegaMenu = useCallback(() => {
    cancelCloseMegaMenu();
    closeTimerRef.current = setTimeout(() => {
      setActiveMegaCategory(null);
    }, 150);
  }, [cancelCloseMegaMenu]);

  const closeMegaMenuImmediate = useCallback(() => {
    cancelCloseMegaMenu();
    setActiveMegaCategory(null);
  }, [cancelCloseMegaMenu]);

  useEffect(() => {
    return () => cancelCloseMegaMenu();
  }, [cancelCloseMegaMenu]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Sync side menu state with route changes and #menu hash
  useEffect(() => {
    const syncFromHash = () => {
      setIsMenuOpen(window.location.hash === "#menu");
      setActiveMegaCategory(null);
    };

    const frameId = requestAnimationFrame(syncFromHash);
    window.addEventListener("hashchange", syncFromHash);
    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("hashchange", syncFromHash);
    };
  }, [pathname]);

  // Handle ESC key when drawer or mega-menu is open
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsMenuOpen(false);
        closeMegaMenuImmediate();
      }
    };

    if (isMenuOpen || activeMegaCategory !== null) {
      window.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen, activeMegaCategory, closeMegaMenuImmediate]);

  interface CenterNavItem {
    label: string;
    href: string;
    megaCategory?: MegaMenuCategory;
  }

  // Center Navbar links (Plots, Apartments, Senior Living, Testimonials, Blogs)
  const centerNavLinks: CenterNavItem[] = [
    { label: "Plots", href: "/plots", megaCategory: "plots" },
    { label: "Apartments", href: "/apartments", megaCategory: "apartments" },
    { label: "Senior Living", href: "/senior-living", megaCategory: "senior-living" },
    { label: "Testimonials", href: "/#testimonials" },
    { label: "Blogs", href: "/#journal" },
  ];

  // Requested side drawer items (clean labels without numbers)
  const drawerLinks = [
    { label: "About Us", href: "/about" },
    { label: "Join Venture", href: "/joint-venture" },
    { label: "NRI", href: "/nri" },
    { label: "Contact Us", href: "/contact" },
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms and Conditions", href: "/terms-and-conditions" },
  ];

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out",
          montserrat.className,
          isScrolled
            ? "bg-[#EBEAE8]/95 backdrop-blur-md shadow-[0_2px_12px_rgba(0,0,0,0.06)] py-2.5 sm:py-3 border-b border-black/10 text-[#1A1A1A]"
            : activeMegaCategory !== null
              ? "bg-[#191817]/97 border-b border-[#EDE1D1]/15 py-4 sm:py-5 md:py-6 text-white"
              : "bg-gradient-to-b from-black/50 via-black/20 to-transparent py-4 sm:py-5 md:py-6 text-white",
          className
        )}
      >
        <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-10">
          <div className="w-full flex items-center justify-between gap-2">
            {/* Left: StepsStone Logo */}
            <div className="flex-shrink-0 flex items-center">
              <Link
                href="/"
                className="inline-flex items-center group focus:outline-none"
                aria-label="StepsStone Promoters Home"
              >
                <Image
                  src="/stepsstone-logo.webp"
                  alt="StepsStone - Start living"
                  width={386}
                  height={65}
                  priority
                  style={{ width: "auto" }}
                  className={cn(
                    "h-5 sm:h-8 md:h-9 lg:h-10 max-h-7 sm:max-h-9 object-contain transition-transform duration-300 group-hover:scale-105",
                    !isScrolled && "drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]"
                  )}
                />
              </Link>
              <span
                aria-hidden="true"
                className={cn(
                  "hidden xl:block h-6 w-px ml-6 transition-colors duration-300",
                  isScrolled ? "bg-black/20" : "bg-white/25"
                )}
              />
            </div>

            {/* Center: Navigation Links (Desktop) */}
            <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8">
              {centerNavLinks.map((link) => {
                const isActive = pathname.startsWith(link.href);
                const isMegaOpenForItem =
                  Boolean(link.megaCategory) &&
                  activeMegaCategory === link.megaCategory;

                if (link.megaCategory) {
                  const category = link.megaCategory;
                  return (
                    <button
                      key={link.label}
                      type="button"
                      aria-expanded={isMegaOpenForItem}
                      aria-haspopup="true"
                      onMouseEnter={() => openMegaCategory(category)}
                      onMouseLeave={scheduleCloseMegaMenu}
                      onClick={() =>
                        isMegaOpenForItem
                          ? closeMegaMenuImmediate()
                          : openMegaCategory(category)
                      }
                      className={cn(
                        "relative text-[9.5px] xl:text-[10px] font-medium uppercase tracking-[0.15em] transition-colors duration-200 py-1 cursor-pointer bg-transparent border-0",
                        isScrolled
                          ? isMegaOpenForItem
                            ? "text-[#8C6D32] font-semibold"
                            : isActive
                              ? "text-[#1A1A1A] font-semibold"
                              : "text-[#1A1A1A]/85 hover:text-[#1A1A1A]"
                          : cn(
                              "drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)]",
                              isMegaOpenForItem
                                ? "text-[#C9A96E] font-semibold"
                                : isActive
                                  ? "text-white font-semibold"
                                  : "text-white/90 hover:text-white"
                            )
                      )}
                    >
                      <span>{link.label}</span>
                      <span
                        aria-hidden="true"
                        className={cn(
                          "absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#C9A96E] transition-transform duration-200 origin-left",
                          isMegaOpenForItem ? "scale-x-100" : "scale-x-0"
                        )}
                      />
                    </button>
                  );
                }

                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    onMouseEnter={scheduleCloseMegaMenu}
                    className={cn(
                      "text-[9.5px] xl:text-[10px] font-medium uppercase tracking-[0.15em] transition-colors duration-200 py-1",
                      isScrolled
                        ? isActive
                          ? "text-[#1A1A1A] font-semibold"
                          : "text-[#1A1A1A]/85 hover:text-[#1A1A1A]"
                        : cn(
                            "drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)]",
                            isActive
                              ? "text-white font-semibold"
                              : "text-white/90 hover:text-white"
                          )
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            {/* Right: Call -> WhatsApp -> Schedule a Visit -> 3-line Bar Menu */}
            <div className="flex items-center space-x-1.5 sm:space-x-4 md:space-x-5 flex-shrink-0">
              {/* Call Button with Instant Call Hover Popover (Direct tel: redirect on click/touch) */}
              <a
                href="tel:+919382893828"
                aria-label="Instant Call (+91 93828 93828)"
                className={cn(
                  "group relative inline-flex items-center justify-center p-1.5 rounded-none transition-colors duration-200",
                  isScrolled
                    ? "text-[#1A1A1A]/85 hover:text-[#1A1A1A]"
                    : "text-white/90 hover:text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)]"
                )}
              >
                <Phone className="w-[17px] h-[17px] sm:w-[18px] sm:h-[18px]" strokeWidth={1.6} />
                <span
                  role="tooltip"
                  className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-200 absolute top-full left-1/2 -translate-x-1/2 mt-3.5 px-3.5 py-2 bg-white text-[#1A1A1A] border border-black/10 shadow-[0_6px_20px_rgba(0,0,0,0.12)] rounded-none text-[10px] font-medium uppercase tracking-[0.18em] whitespace-nowrap z-50"
                >
                  Instant Call
                </span>
              </a>

              {/* WhatsApp Button with Hover Popover (Direct WhatsApp redirect on click/touch) */}
              <a
                href="https://wa.me/919382893828"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with StepsStone on WhatsApp"
                className={cn(
                  "group relative inline-flex items-center justify-center p-1.5 rounded-none transition-colors duration-200",
                  isScrolled
                    ? "text-[#1A1A1A]/85 hover:text-[#1A1A1A]"
                    : "text-white/90 hover:text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)]"
                )}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-[18px] h-[18px] sm:w-[19px] sm:h-[19px]"
                  aria-hidden="true"
                >
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                  <path d="M9.5 9.2c.2-.4.4-.4.6-.4h.4c.1 0 .3 0 .4.3l.6 1.4c.1.2.1.4 0 .5l-.3.4c-.1.1-.2.3-.1.5.2.4.6 1 1.2 1.5.7.6 1.2.8 1.5.9.2.1.4 0 .5-.1l.4-.5c.2-.2.4-.2.6-.1l1.3.6c.2.1.4.2.4.4v.5c0 .4-.4.9-.9 1.1-.5.2-1.4.3-2.9-.3-1.6-.7-2.8-2-3.6-3.3-.6-.9-.9-2-.7-2.9.1-.5.4-.9.7-1.1z" />
                </svg>
                <span
                  role="tooltip"
                  className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-200 absolute top-full left-1/2 -translate-x-1/2 mt-3.5 px-3.5 py-2 bg-white text-[#1A1A1A] border border-black/10 shadow-[0_6px_20px_rgba(0,0,0,0.12)] rounded-none text-[10px] font-medium uppercase tracking-[0.18em] whitespace-nowrap z-50"
                >
                  WhatsApp
                </span>
              </a>

              {/* Schedule a Visit Button */}
              <Link
                href="/schedule-visit"
                className={cn(
                  "inline-flex items-center gap-1 sm:gap-2 px-2.5 py-1.5 sm:px-4 sm:py-2 rounded-none text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.14em] transition-all duration-200 active:scale-95 group flex-shrink-0",
                  isScrolled
                    ? "border border-[#1A1A1A]/75 text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white"
                    : "bg-[#e87324] hover:bg-[#d66519] text-white shadow-md hover:shadow-lg"
                )}
              >
                <span className="hidden sm:inline">Schedule a Visit</span>
                <span className="inline sm:hidden">Schedule</span>
                <ArrowUpRight className="w-3.5 h-3.5 sm:w-3.5 sm:h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>

              {/* Staggered 3-line Bar Menu (Anchored floating dropdown on the same page) */}
              <div
                className="relative"
                onMouseEnter={() => {
                  if (typeof window !== "undefined" && window.innerWidth >= 1024) {
                    closeMegaMenuImmediate();
                    setIsMenuOpen(true);
                  }
                }}
                onMouseLeave={() => {
                  if (typeof window !== "undefined" && window.innerWidth >= 1024) {
                    setIsMenuOpen(false);
                  }
                }}
              >
                <button
                  type="button"
                  onClick={() => {
                    closeMegaMenuImmediate();
                    setIsMenuOpen((prev) => !prev);
                  }}
                  className={cn(
                    "p-1.5 sm:p-2.5 rounded-sm transition-colors focus:outline-none flex-shrink-0 cursor-pointer group min-w-[32px] min-h-[32px] sm:min-w-[36px] sm:min-h-[36px] flex items-center justify-center",
                    isScrolled ? "text-[#1A1A1A] hover:text-[#e87324]" : "text-white hover:text-[#e87324]"
                  )}
                  aria-label="Toggle menu"
                  aria-expanded={isMenuOpen}
                >
                  {/* 3 staggered horizontal lines matching the user's uploaded icon */}
                  <div className="w-5 sm:w-6 h-3.5 sm:h-4 flex flex-col justify-between py-0.5">
                    <span
                      className={cn(
                        "w-3 sm:w-3.5 h-[2px] self-start transition-all duration-200 group-hover:bg-[#e87324]",
                        isScrolled ? "bg-[#1A1A1A]" : "bg-white"
                      )}
                    />
                    <span
                      className={cn(
                        "w-5 sm:w-6 h-[2px] transition-all duration-200 group-hover:bg-[#e87324]",
                        isScrolled ? "bg-[#1A1A1A]" : "bg-white"
                      )}
                    />
                    <span
                      className={cn(
                        "w-3 sm:w-3.5 h-[2px] self-end transition-all duration-200 group-hover:bg-[#e87324]",
                        isScrolled ? "bg-[#1A1A1A]" : "bg-white"
                      )}
                    />
                  </div>
                </button>

                {/* Floating Dropdown Menu: Opens right beneath the bar on the same page, NO sliding sidebar, NO logo inside */}
                <div
                  className={cn(
                    "absolute top-full right-[-8px] sm:right-0 mt-3 w-72 sm:w-80 max-h-[82vh] overflow-y-auto bg-[#0d100e]/95 backdrop-blur-xl border border-white/10 rounded-md shadow-[0_12px_40px_rgba(0,0,0,0.85)] py-2.5 px-2 transform transition-all duration-300 ease-out z-50",
                    isMenuOpen
                      ? "opacity-100 translate-y-0 scale-100 pointer-events-auto visible"
                      : "opacity-0 -translate-y-2 scale-95 pointer-events-none invisible"
                  )}
                >
                  {/* Mobile & Tablet (< lg): Expandable Property Category Accordions + Quick Links */}
                  <div className="lg:hidden pb-2.5 mb-2 border-b border-white/10 px-1">
                    <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#e87324] block mb-1.5 px-2">
                      Properties
                    </span>
                    <MobilePropertyMenuAccordions
                      onNavigate={() => setIsMenuOpen(false)}
                    />
                    <div className="mt-2 pt-2 border-t border-white/10 grid grid-cols-2 gap-1 text-xs px-2">
                      <Link
                        href="/#testimonials"
                        onClick={() => setIsMenuOpen(false)}
                        className="py-1.5 text-stone-300 hover:text-[#e87324] transition-colors"
                      >
                        Testimonials
                      </Link>
                      <Link
                        href="/#journal"
                        onClick={() => setIsMenuOpen(false)}
                        className="py-1.5 text-stone-300 hover:text-[#e87324] transition-colors"
                      >
                        Blogs
                      </Link>
                    </div>
                  </div>

                  {/* 6 Directory Links with Smooth One-by-One Staggered Entrance */}
                  <div className="space-y-0.5">
                    {drawerLinks.map((link, index) => {
                      const isActive = pathname === link.href;

                      return (
                        <div
                          key={link.label}
                          style={{
                            transitionDelay: isMenuOpen ? `${80 + index * 60}ms` : "0ms",
                            transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
                          }}
                          className={cn(
                            "transform transition-all duration-400 ease-out",
                            isMenuOpen
                              ? "opacity-100 translate-x-0"
                              : "opacity-0 translate-x-3"
                          )}
                        >
                          <Link
                            href={link.href}
                            onClick={() => setIsMenuOpen(false)}
                            className={cn(
                              "group flex items-center justify-between py-2 px-2.5 rounded-sm transition-all duration-150 hover:bg-white/[0.06]",
                              isActive
                                ? "text-[#e87324] bg-white/[0.04]"
                                : "text-stone-200 hover:text-[#e87324]"
                            )}
                          >
                            <span className="text-sm font-normal tracking-wide">
                              {link.label}
                            </span>
                            <ChevronRight className="w-3.5 h-3.5 text-stone-500 group-hover:text-[#e87324] group-hover:translate-x-0.5 transition-all opacity-50 group-hover:opacity-100" />
                          </Link>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Desktop Mega-Menu for Plots / Apartments / Senior Living */}
        <DesktopPropertyMegaMenu
          activeCategory={activeMegaCategory}
          onClose={closeMegaMenuImmediate}
          onMouseEnterPanel={cancelCloseMegaMenu}
          onMouseLeavePanel={scheduleCloseMegaMenu}
        />
      </header>

      {/* Full-viewport Click-Outside Overlay to dismiss drawer or mega-menu */}
      {isMenuOpen && (
        <div
          onClick={() => setIsMenuOpen(false)}
          className="fixed inset-0 z-40 bg-transparent"
          aria-hidden="true"
        />
      )}
      {activeMegaCategory !== null && !isMenuOpen && (
        <div
          onClick={closeMegaMenuImmediate}
          className="hidden lg:block fixed inset-0 z-40 bg-black/45 transition-opacity duration-200"
          aria-hidden="true"
        />
      )}
    </>
  );
};

export default Header;
