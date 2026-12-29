import Image from "next/image";
import Link from "next/link";
import { cacheLife } from "next/cache";
import { contactInfo } from "@/data/site-data";

const COMPANY_LINKS = [
  { label: "About Us", href: "/about" },
  { label: "NRI", href: "/nri" },
  { label: "Joint Venture", href: "/joint-venture" },
  { label: "Channel Partner", href: "/channel-partner" },
  { label: "Blog", href: "/blog" },
  { label: "Contact Us", href: "/contact" },
];

const PORTFOLIO_LINKS = [
  { label: "Apartments", href: "/apartments" },
  { label: "Plots", href: "/plots" },
  { label: "Senior Living", href: "/senior-living" },
  { label: "Ongoing Projects", href: "/#newly-launched" },
  { label: "Testimonials", href: "/#testimonials" },
];

const SOCIAL_LINKS = [
  { name: "Instagram", href: contactInfo.socialMedia.instagram },
  { name: "Facebook", href: contactInfo.socialMedia.facebook },
  { name: "YouTube", href: contactInfo.socialMedia.youtube },
  { name: "LinkedIn", href: contactInfo.socialMedia.linkedin },
];

const phone = contactInfo.phones[0].number;
const email = contactInfo.emails[0].email;

export async function Footer() {
  "use cache";
  cacheLife("hours");

  return (
    <footer className="w-full border-t border-black/10 bg-[#fbfaf7] text-[#1f201e]">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.95fr_0.95fr_1fr] lg:gap-8 lg:py-16">
          {/* Brand Column */}
          <div className="max-w-[310px]">
            <Link href="/" className="inline-block" aria-label="StepsStone Promoters Home">
              <Image
                src="/stepsstone-logo.webp"
                alt="StepsStone - Start living"
                width={386}
                height={65}
                style={{ width: "auto" }}
                className="h-7 sm:h-8 object-contain"
              />
            </Link>
            <p className="mt-5 text-[13.5px] leading-[1.7] text-[#44403c]">
              Crafting enduring residences and plotted communities across Chennai
              for over two decades&mdash;built on clarity, quality, and trust.
            </p>
            <p className="mt-5 font-display text-[14px] tracking-[0.01em] text-[#44403c]">
              23+ Years of Excellence &middot; Chennai
            </p>
          </div>

          {/* Company Links */}
          <nav aria-labelledby="footer-company">
            <h2
              id="footer-company"
              className="font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-[#44403c]"
            >
              Company
            </h2>
            <ul className="mt-5 space-y-3">
              {COMPANY_LINKS.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-[13.5px] leading-snug text-[#1f201e] transition-colors hover:text-[#cb762f]"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Portfolio Links */}
          <nav aria-labelledby="footer-portfolio">
            <h2
              id="footer-portfolio"
              className="font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-[#44403c]"
            >
              Portfolio
            </h2>
            <ul className="mt-5 space-y-3">
              {PORTFOLIO_LINKS.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-[13.5px] leading-snug text-[#1f201e] transition-colors hover:text-[#cb762f]"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Connect Column */}
          <div>
            <h2
              id="footer-connect"
              className="font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-[#44403c]"
            >
              Connect
            </h2>
            <div className="mt-5 flex flex-col items-start gap-3">
              <a
                href={`tel:${phone.replace(/\s/g, "")}`}
                className="text-[13.5px] leading-snug tabular-nums text-[#1f201e] transition-colors hover:text-[#cb762f]"
              >
                {phone}
              </a>
              <a
                href={`mailto:${email}`}
                className="text-[13.5px] leading-snug text-[#1f201e] transition-colors hover:text-[#cb762f]"
              >
                {email}
              </a>
              <Link
                href="/schedule-visit"
                className="mt-1.5 inline-flex items-center justify-center border border-black/15 bg-white px-6 py-3 text-[12.5px] font-medium text-[#1a1a1a] transition-colors hover:border-[#cb762f] hover:text-[#cb762f]"
              >
                Schedule a Visit
              </Link>
            </div>

            <div className="mt-6 border-t border-black/10 pt-4">
              <ul
                aria-label="Social media"
                className="flex flex-wrap gap-x-4 gap-y-2 text-[12.5px] text-[#57534e]"
              >
                {SOCIAL_LINKS.map(({ name, href }) => (
                  <li key={name}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-[#1a1a1a]"
                    >
                      {name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="flex flex-col items-start justify-between gap-3 border-t border-black/10 py-5 sm:flex-row sm:items-center">
          <p className="text-[12.5px] tabular-nums text-[#57534e]">
            &copy; {new Date().getFullYear()} StepsStone Promoters Pvt Ltd. All rights reserved.
          </p>
          <div className="flex items-center gap-5 text-[12.5px]">
            <span className="text-[#57534e]">Chennai, India</span>
            <a
              href="#top"
              className="text-[#1a1a1a] transition-colors hover:text-[#cb762f]"
            >
              Back to top &uarr;
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
