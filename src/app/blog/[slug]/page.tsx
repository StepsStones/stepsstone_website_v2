import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Urbanist, Plus_Jakarta_Sans } from "next/font/google";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { JOURNAL_CATEGORIES } from "@/data/journal-data";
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

interface ArticleEntry {
  slug: string;
  title: string;
  description: string;
  categoryLabel: string;
  image?: string;
  keyPoints: string[];
}

const ALL_ARTICLES: ArticleEntry[] = [
  ...JOURNAL_CATEGORIES.flatMap((cat) =>
    cat.articles.map((a) => ({
      slug: a.url.split("/").pop() || a.id,
      title: a.title,
      description: a.description,
      categoryLabel: a.categoryLabel,
      image: a.image,
      keyPoints: [
        "Verified corridor and legal documentation insights curated by StepsStone's research team.",
        "Practical checkpoints covering DTCP / CMDA approvals, RERA registration, and clear title verification.",
        "Long-term infrastructure, rental yield, and appreciation considerations across Tamil Nadu.",
      ],
    }))
  ),
  ...blogPosts.map((b) => ({
    slug: b.slug,
    title: b.title,
    description: b.excerpt,
    categoryLabel: b.category,
    keyPoints: [
      "Step-by-step homebuyer guidance tailored for Chennai and Tamil Nadu property buyers.",
      "Clear title deeds, Vastu-compliant planning, and infrastructure growth analysis.",
    ],
  })),
];

export async function generateStaticParams() {
  return ALL_ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = ALL_ARTICLES.find((a) => a.slug === slug);
  if (!article) return { title: "Article | StepsStone Journal" };
  return {
    title: `${article.title} | StepsStone Journal`,
    description: article.description,
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = ALL_ARTICLES.find((a) => a.slug === slug);

  if (!article) notFound();

  const related = ALL_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <div className={cn("w-full bg-[#FAF7F2] min-h-screen", plusJakarta.className)}>
      {/* Compact Editorial Banner */}
      <section className="relative pt-24 sm:pt-28 pb-8 sm:pb-10 bg-[#121413] text-white border-b border-stone-800">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/70 via-stone-900 to-black" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
          <Link
            href="/blog"
            className={cn(
              "inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-amber-400 hover:text-white transition-colors mb-4",
              urbanist.className
            )}
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Journal</span>
          </Link>
          <span
            className={cn(
              "text-[10.5px] uppercase tracking-[0.22em] text-amber-400 font-semibold block mb-2",
              urbanist.className
            )}
          >
            {article.categoryLabel}
          </span>
          <h1
            className={cn(
              "text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-white leading-snug",
              urbanist.className
            )}
          >
            {article.title}
          </h1>
        </div>
      </section>

      {/* Article Content */}
      <article className="py-10 sm:py-12 max-w-4xl mx-auto px-4 sm:px-6">
        {article.image && (
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl mb-8 bg-stone-900">
            <Image
              src={article.image}
              alt={article.title}
              fill
              className="object-cover"
            />
          </div>
        )}

        <div className="bg-white border border-stone-200/80 rounded-xl p-6 sm:p-8 shadow-xs space-y-6">
          <p className="text-base sm:text-lg text-stone-800 leading-relaxed font-normal">
            {article.description}
          </p>

          <div className="pt-4 border-t border-stone-100">
            <h2
              className={cn(
                "text-lg sm:text-xl font-semibold text-stone-900 mb-3",
                urbanist.className
              )}
            >
              Key Takeaways
            </h2>
            <ul className="space-y-2.5 text-sm text-stone-600 leading-relaxed">
              {article.keyPoints.map((pt, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="text-[#e87324] font-bold">&bull;</span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-5 border-t border-stone-100 flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/plots"
              className={cn(
                "inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] font-semibold text-[#1b4332] hover:text-[#e87324] transition-colors",
                urbanist.className
              )}
            >
              <span>Explore StepsStone Projects</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/schedule-visit"
              className={cn(
                "px-5 py-2.5 bg-[#e87324] hover:bg-[#d56318] text-white text-xs font-semibold uppercase tracking-wider rounded-sm transition-colors",
                urbanist.className
              )}
            >
              Schedule a Site Visit
            </Link>
          </div>
        </div>

        {/* Related Articles */}
        <div className="mt-10">
          <h3
            className={cn(
              "text-lg font-semibold text-stone-900 mb-4",
              urbanist.className
            )}
          >
            More From The StepsStone Journal
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {related.map((rel) => (
              <Link
                key={rel.slug}
                href={`/blog/${rel.slug}`}
                className="bg-white border border-stone-200/80 hover:border-[#e87324] rounded-xl p-4 transition-colors flex flex-col justify-between"
              >
                <div>
                  <span
                    className={cn(
                      "text-[10px] font-semibold uppercase tracking-[0.18em] text-[#e87324]",
                      urbanist.className
                    )}
                  >
                    {rel.categoryLabel}
                  </span>
                  <h4
                    className={cn(
                      "text-sm font-semibold text-stone-900 mt-1.5 leading-snug line-clamp-2",
                      urbanist.className
                    )}
                  >
                    {rel.title}
                  </h4>
                </div>
                <span
                  className={cn(
                    "mt-3 text-[11px] font-semibold text-[#1b4332] inline-flex items-center gap-1",
                    urbanist.className
                  )}
                >
                  Read Article <ArrowRight className="w-3 h-3" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </article>
    </div>
  );
}
