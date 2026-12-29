"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { allProjects } from "@/data/site-data";
import "./ProjectShowcase.css";

interface ShowcaseMeta {
  slug: string;
  image: string;
  details: string;
  priceLine: string;
}

const selection: ShowcaseMeta[] = [
  {
    slug: "aalam-pollachi-phase2",
    image: "aalam-pollachi",
    details: "Senior Living / 1–3 BHK",
    priceLine: "from ₹37 Lakhs / 160 units",
  },
  {
    slug: "srinivasa-palms-thiruvidanthai-ph-2",
    image: "thiruvidanthai",
    details: "Villa Plots / 875–5,924 sq.ft",
    priceLine: "from ₹40 Lakhs / 60 units",
  },
  {
    slug: "aero-square",
    image: "aero-square",
    details: "Villa Plots / 533–3,433 sq.ft",
    priceLine: "from ₹2,390/sq.ft / DTCP Approved",
  },
  {
    slug: "vista-kolathur",
    image: "vista",
    details: "Villa Plots / 788–2,316 sq.ft",
    priceLine: "from ₹1.05 Cr / 58 units",
  },
  {
    slug: "avarta-resort-phase-2",
    image: "avarta-phase-2",
    details: "Resort Plots / 618–3,500 sq.ft",
    priceLine: "from ₹14 Lakhs / 58 units",
  },
  {
    slug: "mogappair-west",
    image: "mogappair-west",
    details: "Apartments / 3–4 BHK",
    priceLine: "from ₹1.80 Cr / Coming Soon",
  },
  {
    slug: "vatsa-amaze",
    image: "vatsa-amaze",
    details: "Apartments / 2–4 BHK",
    priceLine: "Delivered / 107 units",
  },
  {
    slug: "vatsa-4-avm",
    image: "vatsa-4-avm",
    details: "Apartments / 1.5–3 BHK",
    priceLine: "Delivered / 47 units",
  },
  {
    slug: "artithaa",
    image: "artithaa",
    details: "Apartments / 1–3 BHK",
    priceLine: "Delivered / 76 units",
  },
  {
    slug: "vatsa-3",
    image: "vatsa-3",
    details: "Apartments / 1–3 BHK",
    priceLine: "Delivered / 92 units",
  },
];
const directory = "#property-directory";
const cards = selection.map(({ slug, image, details, priceLine }) => {
  const project = allProjects.find(item => item.slug === slug);
  if (!project) throw new Error(`Missing showcase project: ${slug}`);
  return { project, image, details, priceLine };
});

export function ProjectShowcase() {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [travel, setTravel] = useState(0);
  const currentOffsetRef = useRef(0);

  useLayoutEffect(() => {
    const sectionEl = section.current;
    const railEl = rail.current;
    const trackEl = track.current;
    if (!sectionEl || !railEl || !trackEl) return;

    let maxTravel = 0;
    let targetX = 0;
    let currentX = 0;
    let rafId = 0;

    const getGutter = () => {
      if (window.innerWidth < 640) return 0;
      return parseFloat(getComputedStyle(sectionEl).getPropertyValue("--gutter")) || 40;
    };

    const measure = () => {
      const gutter = getGutter();
      const rawTravel = trackEl.scrollWidth - railEl.clientWidth;
      const nextTravel = rawTravel > 4 ? Math.ceil(rawTravel + gutter) : 0;
      maxTravel = nextTravel;
      setTravel(nextTravel);
      updateTarget();
    };

    const updateTarget = () => {
      if (maxTravel <= 0) {
        targetX = 0;
        return;
      }
      const rect = sectionEl.getBoundingClientRect();
      const totalScroll = Math.max(1, sectionEl.offsetHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, -rect.top / totalScroll));
      targetX = progress * maxTravel;
    };

    const render = () => {
      currentX += (targetX - currentX) * 0.16;
      if (Math.abs(targetX - currentX) < 0.25) currentX = targetX;
      currentOffsetRef.current = currentX;
      trackEl.style.transform =
        maxTravel > 0 ? `translate3d(${(-currentX).toFixed(2)}px, 0, 0)` : "translate3d(0, 0, 0)";
      rafId = requestAnimationFrame(render);
    };

    const observer = new ResizeObserver(measure);
    observer.observe(railEl);
    observer.observe(trackEl);
    window.addEventListener("scroll", updateTarget, { passive: true });
    window.addEventListener("resize", measure, { passive: true });
    measure();
    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("scroll", updateTarget);
      window.removeEventListener("resize", measure);
    };
  }, []);

  function reveal(card: HTMLElement) {
    const viewport = rail.current!;
    const left = card.offsetLeft;
    if (travel) {
      const top = section.current!.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: top + Math.min(travel, left), behavior: "instant" });
    } else {
      viewport.scrollTo({ left, behavior: "instant" });
    }
  }

  return (
    <section ref={section} aria-labelledby="explore-projects" className="project-showcase-section"
      style={travel ? { height: `calc(100vh + ${travel}px)` } : undefined} data-pinned={Boolean(travel)}>
      <div ref={stage} className="project-showcase-stage">
        <div className="project-showcase-heading">
          <h2 id="explore-projects">Explore Our Projects</h2>
          <Link href={directory}>View All Projects <ArrowUpRight size={16} /></Link>
        </div>
        <div ref={rail} className="project-showcase-rail" tabIndex={0} role="region" aria-label="Project cards"
          onFocus={event => {
            const card = event.target.closest<HTMLElement>("[data-card]");
            if (!card) return;
            const rect = card.getBoundingClientRect();
            const bounds = rail.current!.getBoundingClientRect();
            if (rect.left < bounds.left - 1 || rect.right > bounds.right + 1) reveal(card);
          }}
          onKeyDown={event => {
            if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
            const items = Array.from(track.current!.children) as HTMLElement[];
            const offset = travel ? currentOffsetRef.current : rail.current!.scrollLeft;
            const next = event.key === "Home" ? items[0] : event.key === "End" ? items.at(-1) :
              event.key === "ArrowRight" ? items.find(item => item.offsetLeft > offset + 2) :
              items.filter(item => item.offsetLeft < offset - 2).at(-1);
            if (next) { event.preventDefault(); reveal(next); }
          }}>
          <div ref={track} className="project-showcase-track">
            {cards.map(({ project, image, details, priceLine }) => {
              const url = `/project/${project.slug}`;
              const [name, qualifier] = project.name.replace(/^StepsStone\s+/i, "").split(/\s+[\u2013\u2014-]\s+/);
              const phase = qualifier?.match(/\bphase\s+(?:\d+|[IVX]+)\b/i)?.[0];
              const title = phase ? `${name} ${phase}` : name;
              return <article key={project.slug} data-card className="project-showcase-card">
                <div className="project-showcase-photo"><Image src={`/images/projects/${image}.webp`} alt={title} fill sizes="(min-width: 1350px) 384px, (min-width: 1024px) 29vw, (min-width: 640px) 43vw, 80vw" /></div>
                <p className="project-showcase-location">{project.location}</p>
                <h3 className="project-showcase-title">{title}</h3>
                <p className="project-showcase-details">{details}</p>
                <p className="project-showcase-price">{priceLine}</p>
                <div className="project-showcase-actions">
                  <Link href={url} className="project-showcase-explore" aria-label={`Explore ${title}`}>
                    <span className="project-showcase-explore-label">Explore</span>
                    <ArrowRight size={14} strokeWidth={1.5} />
                  </Link>
                  <Link href={url + "#project-enquiry"} className="project-showcase-enquire" aria-label={`Enquire about ${title}`}>Enquire Now</Link>
                </div>
              </article>;
            })}
            <Link href={directory} data-card className="project-showcase-last">
              <div className="project-showcase-last-top">
                <ArrowUpRight size={36} strokeWidth={1} />
              </div>
              <div className="project-showcase-last-body">
                <h3>Find the Right Space for Your Future</h3>
                <p>Explore all our ongoing developments and discover a place that feels like yours.</p>
              </div>
              <span className="project-showcase-last-cta">
                <span>View All Projects</span>
                <ArrowRight size={14} strokeWidth={1.5} />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
