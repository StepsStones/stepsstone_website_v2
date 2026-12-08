import { allProjects, Project, ProjectCategory } from "./site-data";

export type MegaMenuCategory = ProjectCategory;

export interface CategoryMeta {
  id: MegaMenuCategory;
  label: string;
  href: string;
}

export const MEGA_MENU_CATEGORIES: CategoryMeta[] = [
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

const CATEGORY_FALLBACK_IMAGES: Record<MegaMenuCategory, string> = {
  plots: "/images/projects/one-aero.webp",
  apartments: "/images/projects/viraam-2.webp",
  "senior-living": "/images/projects/aalam-pollachi.webp",
};

export interface CategoryMegaMenuData {
  category: CategoryMeta;
  ongoing: Project[];
  completed: Project[];
  upcoming: Project[];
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
  const image =
    (project && VERIFIED_PROJECT_IMAGES[project.slug]) ||
    CATEGORY_FALLBACK_IMAGES[category];
  return { project, image };
}

/**
 * Derives structured ONGOING | COMPLETED | UPCOMING | RECENT PROJECT data
 * directly from the centralized `allProjects` dataset.
 */
export function getMegaMenuData(categoryId: MegaMenuCategory): CategoryMegaMenuData {
  const category =
    MEGA_MENU_CATEGORIES.find((c) => c.id === categoryId) ?? MEGA_MENU_CATEGORIES[0];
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
    recentProject,
    recentImage,
  };
}
