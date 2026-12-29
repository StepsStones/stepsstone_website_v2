import { allProjects, Project, ProjectCategory } from "./site-data";

export type MegaMenuCategory = ProjectCategory | "new-launches";

export interface CategoryMeta {
  id: MegaMenuCategory;
  label: string;
  href: string;
}

export const MEGA_MENU_CATEGORIES: CategoryMeta[] = [
  { id: "new-launches", label: "New Launches", href: "/#newly-launched" },
  { id: "plots", label: "Plots", href: "/plots" },
  { id: "apartments", label: "Apartments", href: "/apartments" },
  { id: "senior-living", label: "Senior Living", href: "/senior-living" },
];

/** Verified local project photographs present under /public/images/projects/. */
const VERIFIED_PROJECT_IMAGES: Record<string, string> = {
  "viraam-2": "/images/projects/viraam-2.webp",
  "one-aaero": "/images/projects/one-aero.webp",
  "one-aaero-phase-2": "/images/projects/one-aero.webp",
  "one-aaero-phase-3": "/images/projects/one-aero.webp",
  "aero-square": "/images/projects/one-aero.webp",
  "secret-auraa": "/images/projects/secret-auraa.webp",
  "secret-auraa-phase-2": "/images/projects/secret-auraa.webp",
  "secret-auraa-phase-3": "/images/projects/secret-auraa.webp",
  "vista-kolathur": "/images/projects/vista.webp",
  "srinivasa-palms-thiruvidanthai-ph-2": "/images/projects/thiruvidanthai.webp",
  "avarta-resort-phase-2": "/images/projects/avarta-phase-2.webp",
  "avarta-resort-ecr": "/images/projects/avarta-phase-2.webp",
  "aalam-pollachi-phase2": "/images/projects/aalam-pollachi.webp",
  "aalam-coimbatore": "/images/projects/aalam-pollachi.webp",
};

const CATEGORY_FALLBACK_IMAGES: Record<ProjectCategory, string> = {
  plots: "/images/projects/one-aero.webp",
  apartments: "/images/projects/viraam-2.webp",
  "senior-living": "/images/projects/aalam-pollachi.webp",
};

export interface MegaMenuColumnGroup {
  key: string;
  heading: string;
  projects: Project[];
  viewAllHref: string;
}

export interface CategoryMegaMenuData {
  category: CategoryMeta;
  ongoing: Project[];
  completed: Project[];
  upcoming: Project[];
  columns: MegaMenuColumnGroup[];
  summaryText: string;
  recentProject: Project | null;
  recentImage: string;
}

/**
 * Selects the most recently added ongoing project (falling back to upcoming/completed)
 * paired with a verified local project photograph for Column 4.
 */
function resolveRecentProject(
  ongoing: Project[],
  upcoming: Project[],
  completed: Project[],
  category: MegaMenuCategory
): { project: Project | null; image: string } {
  const pool = [...[...ongoing].reverse(), ...[...upcoming].reverse(), ...completed];
  const withVerifiedImage = pool.find((p) => VERIFIED_PROJECT_IMAGES[p.slug]);
  const project = withVerifiedImage ?? pool[0] ?? null;
  const fallbackKey: ProjectCategory =
    category === "new-launches" ? "apartments" : category;
  const image =
    (project && VERIFIED_PROJECT_IMAGES[project.slug]) ||
    CATEGORY_FALLBACK_IMAGES[fallbackKey];
  return { project, image };
}

/**
 * Derives structured 3-column + RECENT PROJECT data directly from `allProjects`.
 * - For `new-launches`: PLOTS | APARTMENTS | SENIOR LIVING (ongoing + upcoming)
 * - For a category: ONGOING | COMPLETED | UPCOMING
 */
export function getMegaMenuData(categoryId: MegaMenuCategory): CategoryMegaMenuData {
  const category =
    MEGA_MENU_CATEGORIES.find((c) => c.id === categoryId) ?? MEGA_MENU_CATEGORIES[0];

  if (category.id === "new-launches") {
    const active = allProjects.filter(
      (p) => p.status === "ongoing" || p.status === "upcoming"
    );
    const plots = active.filter((p) => p.category === "plots");
    const apartments = active.filter((p) => p.category === "apartments");
    const seniorLiving = active.filter((p) => p.category === "senior-living");

    const { project: recentProject, image: recentImage } = resolveRecentProject(
      allProjects.filter((p) => p.slug === "viraam-2"),
      active,
      [],
      "new-launches"
    );

    return {
      category,
      ongoing: active.filter((p) => p.status === "ongoing"),
      completed: [],
      upcoming: active.filter((p) => p.status === "upcoming"),
      columns: [
        { key: "plots", heading: "Plots", projects: plots, viewAllHref: "/plots/ongoing" },
        { key: "apartments", heading: "Apartments", projects: apartments, viewAllHref: "/apartments/ongoing" },
        { key: "senior-living", heading: "Senior Living", projects: seniorLiving, viewAllHref: "/senior-living/ongoing" },
      ],
      summaryText: `${plots.length} plots · ${apartments.length} apartments · ${seniorLiving.length} senior living`,
      recentProject,
      recentImage,
    };
  }

  const categoryProjects = allProjects.filter((p) => p.category === category.id);

  const ongoing = categoryProjects.filter((p) => p.status === "ongoing");
  const completed = categoryProjects.filter((p) => p.status === "completed");
  const upcoming = categoryProjects.filter((p) => p.status === "upcoming");

  const { project: recentProject, image: recentImage } = resolveRecentProject(
    ongoing,
    upcoming,
    completed,
    category.id
  );

  return {
    category,
    ongoing,
    completed,
    upcoming,
    columns: [
      { key: "ongoing", heading: "ongoing", projects: ongoing, viewAllHref: `/${category.id}/ongoing` },
      { key: "completed", heading: "completed", projects: completed, viewAllHref: `/${category.id}/completed` },
      { key: "upcoming", heading: "upcoming", projects: upcoming, viewAllHref: `/${category.id}/upcoming` },
    ],
    summaryText: `${ongoing.length} ongoing · ${completed.length} completed · ${upcoming.length} upcoming`,
    recentProject,
    recentImage,
  };
}
