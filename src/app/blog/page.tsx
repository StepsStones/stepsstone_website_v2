import { Metadata } from "next";
import Link from "next/link";
import { Urbanist, Plus_Jakarta_Sans } from "next/font/google";
import { Calendar, ArrowRight } from "lucide-react";
import { blogPosts } from "@/data/site-data";
import { cn } from "@/lib/utils";

const urbanist = Urbanist({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Real Estate Blog & Buying Guides | StepsStone Promoters Chennai",
  description:
    "Expert articles on Chennai real estate, ECR plot investments, apartment buying checklists, Vastu guidelines, and senior living trends by StepsStone Promoters.",
};

export default function BlogPage() {
  const featuredPost = blogPosts[0];

  return (
    <div className={cn("w-full bg-[#FAF7F2] min-h-screen", plusJakarta.className)}>
      {/* Compact Editorial Banner */}
      <section className="relative pt-24 sm:pt-28 pb-8 sm:pb-10 bg-[#121413] text-white border-b border-stone-800">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/70 via-stone-900 to-black" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <span
            className={cn(
              "text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-amber-400 font-semibold block mb-1.5",
              urbanist.className
            )}
          >
            Knowledge Center
          </span>
          <h1
            className={cn(
              "text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-white mb-2",
              urbanist.className
            )}
          >
            Real Estate Insights &amp; Guides
          </h1>
          <p className="text-xs sm:text-sm text-stone-300 font-normal max-w-xl leading-relaxed">
            In-depth perspectives, locality reviews, legal checklists, and investment analyses prepared by StepsStone&apos;s research team.
          </p>
        </div>
      </section>

      {/* Main Content Section (Compact Legacy Proportions) */}
      <section className="py-10 sm:py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Featured Article */}
        {featuredPost && (
          <div className="mb-10 sm:mb-12">
            <span
              className={cn(
                "text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#e87324] font-semibold block mb-2.5",
                urbanist.className
              )}
            >
              Featured Analysis
            </span>
            <div className="bg-white border border-stone-200/80 rounded-xl overflow-hidden shadow-sm grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-7 bg-gradient-to-tr from-stone-950 via-stone-900 to-emerald-950 p-6 sm:p-8 flex flex-col justify-between text-white">
                <div className="flex items-center gap-3 text-[11px]">
                  <span
                    className={cn(
                      "px-2.5 py-0.5 bg-amber-500/20 text-amber-300 border border-amber-500/30 rounded-full font-semibold uppercase tracking-wider",
                      urbanist.className
                    )}
                  >
                    {featuredPost.category}
                  </span>
                  <span className="text-stone-300 font-medium flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-amber-400/80" />
                    {featuredPost.date}
                  </span>
                </div>

                <div className="py-5">
                  <h2
                    className={cn(
                      "text-xl sm:text-2xl lg:text-[26px] font-semibold tracking-tight text-white mb-2.5 leading-snug",
                      urbanist.className
                    )}
                  >
                    {featuredPost.title}
                  </h2>
                  <p className="text-stone-300 text-xs sm:text-sm font-normal leading-relaxed max-w-xl">
                    {featuredPost.excerpt}
                  </p>
                </div>

                <div className="text-[11px] text-stone-400 font-medium">
                  By StepsStone Research Desk &bull; 5 Min Read
                </div>
              </div>

              <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-5">
                <div>
                  <h3
                    className={cn(
                      "text-lg sm:text-xl font-semibold tracking-tight text-stone-900 mb-3",
                      urbanist.className
                    )}
                  >
                    Key Article Takeaways
                  </h3>
                  <ul className="space-y-2.5 text-xs sm:text-[13px] text-stone-600 leading-relaxed">
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-700 font-bold">&bull;</span>
                      <span>
                        The infrastructure boom along the ECR corridor driving double-digit land appreciation.
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-700 font-bold">&bull;</span>
                      <span>
                        Proximity to emerging entertainment hubs, IT parks, and proposed Sports City.
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-700 font-bold">&bull;</span>
                      <span>
                        Importance of verifying DTCP and RERA approval numbers before purchasing coastal land.
                      </span>
                    </li>
                  </ul>
                </div>

                <div className="pt-4 border-t border-stone-100">
                  <Link
                    href="/plots/ongoing"
                    className={cn(
                      "inline-flex items-center gap-2 text-xs uppercase tracking-[0.15em] font-semibold text-[#1b4332] hover:text-[#e87324] transition-colors",
                      urbanist.className
                    )}
                  >
                    <span>Explore ECR Plot Projects</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Regular Articles Header */}
        <div className="mb-6 sm:mb-7">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="w-5 h-[1.5px] bg-[#e87324]" />
            <span
              className={cn(
                "text-[10px] sm:text-[11px] uppercase tracking-[0.22em] font-semibold text-[#1b4332]",
                urbanist.className
              )}
            >
              Recent Articles
            </span>
          </div>
          <h2
            className={cn(
              "text-2xl sm:text-3xl font-semibold tracking-tight text-stone-900",
              urbanist.className
            )}
          >
            Homebuyer Knowledge Library
          </h2>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogPosts.map((post) => (
            <article
              key={post.id}
              id={post.slug}
              className="group bg-white border border-stone-200/80 rounded-xl overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between"
            >
              <div className="relative h-32 sm:h-36 bg-gradient-to-tr from-stone-900 via-stone-800 to-emerald-950 p-5 flex flex-col justify-between text-white">
                <div className="flex justify-between items-center text-[11px]">
                  <span
                    className={cn(
                      "uppercase tracking-[0.15em] font-semibold text-amber-400",
                      urbanist.className
                    )}
                  >
                    {post.category}
                  </span>
                  <span className="text-stone-300 font-medium">{post.date}</span>
                </div>
                <div className={cn("text-xs text-stone-300/90 font-medium tracking-wide", urbanist.className)}>
                  StepsStone Editorial
                </div>
              </div>

              <div className="p-5 flex flex-col flex-grow justify-between">
                <div>
                  <h3
                    className={cn(
                      "text-base sm:text-lg font-semibold tracking-tight text-stone-900 group-hover:text-[#1b4332] transition-colors leading-snug mb-2",
                      urbanist.className
                    )}
                  >
                    {post.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-stone-600 font-normal leading-relaxed mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>

                <div className="pt-3.5 border-t border-stone-100 flex items-center justify-between text-xs">
                  <span className="text-stone-400 font-medium">4 Min Read</span>
                  <span
                    className={cn(
                      "text-[#1b4332] font-semibold flex items-center gap-1 group-hover:text-[#e87324] transition-colors",
                      urbanist.className
                    )}
                  >
                    <span>Full Guide</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
