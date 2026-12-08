import { allProjects, Project, ProjectCategory } from "@/data/site-data";

export interface LocalityMeta {
  slug: string;
  category: ProjectCategory;
  title: string;
  subtitle: string;
  description: string;
  matchTerms: string[];
}

export const LOCALITY_PAGES: LocalityMeta[] = [
  // Apartments localities
  {
    slug: "porur",
    category: "apartments",
    title: "Flats for Sale in Porur",
    subtitle: "Vastu-Compliant Apartments in Porur & Kattupakkam",
    description:
      "Explore StepsStone's luxury 2 & 3 BHK residential apartments in and around Porur with zero common walls, clear titles, and immediate connectivity to DLF IT Park and Metro corridors.",
    matchTerms: ["porur", "kattupakkam"],
  },
  {
    slug: "kattupakkam",
    category: "apartments",
    title: "Flats for Sale in Kattupakkam",
    subtitle: "Ready-to-Move & Ongoing Homes in Kattupakkam",
    description:
      "Discover StepsStone's landmark apartment communities across Kattupakkam, featuring Viraam 2 and delivered Vatsa residences engineered for cross-ventilation and privacy.",
    matchTerms: ["kattupakkam", "porur"],
  },

  // Plots localities
  {
    slug: "thirumazhisai",
    category: "plots",
    title: "Plots for Sale in Thirumazhisai",
    subtitle: "CMDA & DTCP Approved Plots in Thirumazhisai",
    description:
      "Explore StepsStone Srinivasa Palms plotted communities in Thirumazhisai — strategically positioned near the satellite township growth zone and Outer Ring Road.",
    matchTerms: ["thirumazhisai", "poonamallee"],
  },
  {
    slug: "poonamallee",
    category: "plots",
    title: "Plots for Sale in Poonamallee",
    subtitle: "Prime Residential Villa Plots in Poonamallee",
    description:
      "Invest in high-appreciation residential plots around Poonamallee with metro corridor proximity, clear title deeds, and gated blacktop infrastructure.",
    matchTerms: ["poonamallee", "thirumazhisai"],
  },
  {
    slug: "kattupakkam",
    category: "plots",
    title: "Plots for Sale in Kattupakkam",
    subtitle: "Residential Land Assets in Kattupakkam",
    description:
      "View StepsStone's curated villa plot developments in the Kattupakkam residential hub with established civic amenities and seamless access to Porur.",
    matchTerms: ["kattupakkam", "vatsa vivid"],
  },
  {
    slug: "east-coast-road-ecr",
    category: "plots",
    title: "Plots for Sale in ECR",
    subtitle: "Scenic Coastal Villa Plots Along East Coast Road",
    description:
      "Browse DTCP & RERA-approved plotted developments along Chennai's East Coast Road (ECR) — including Secret Auraa in Nemmeli, Srinivasa Palms in Thiruvidanthai, and Avarta Resort.",
    matchTerms: ["ecr", "nemmeli", "thiruvidanthai", "kovalam", "kelambakkam"],
  },
  {
    slug: "sunguvarchatram",
    category: "plots",
    title: "Plots for Sale in Sunguvarchatram",
    subtitle: "High-Growth Industrial & Airport Corridor Plots",
    description:
      "Explore StepsStone One Aaero Phases 1–3 and Aero Square residential plots in Sunguvarchatram along the NH-48 Sriperumbudur growth corridor.",
    matchTerms: ["sunguvarchatram", "aaero", "aero"],
  },
  {
    slug: "kovalam",
    category: "plots",
    title: "Plots for Sale in Kovalam",
    subtitle: "Coastal Gated Community Plots in Kovalam, ECR",
    description:
      "Discover clear-title villa plots near Kovalam Beach and OMR–ECR link corridors with lush avenue plantations and rapid investment appreciation.",
    matchTerms: ["kovalam", "secret auraa", "ecr"],
  },
  {
    slug: "thiruvidanthai",
    category: "plots",
    title: "Plots for Sale in Thiruvidanthai",
    subtitle: "DTCP & RERA Approved Plots in Thiruvidanthai, ECR",
    description:
      "Explore StepsStone Srinivasa Palms Thiruvidanthai Phases 1 & 2, minutes from Covelong Beach and Mahabalipuram along East Coast Road.",
    matchTerms: ["thiruvidanthai", "srinivasa palms", "ecr"],
  },
  {
    slug: "parandur",
    category: "plots",
    title: "Plots for Sale in Parandur",
    subtitle: "Greenfield Airport Influence Zone Land Investments",
    description:
      "Explore high-potential residential plots in the Parandur–Sunguvarchatram belt positioned to benefit from Chennai's upcoming greenfield airport infrastructure.",
    matchTerms: ["sunguvarchatram", "aaero", "aero", "thirumazhisai"],
  },
];

export function getLocalityProjects(
  category: ProjectCategory,
  matchTerms: string[]
): Project[] {
  const inCategory = allProjects.filter((p) => p.category === category);
  const matched = inCategory.filter((p) => {
    const haystack = `${p.name} ${p.location} ${p.description}`.toLowerCase();
    return matchTerms.some((term) => haystack.includes(term.toLowerCase()));
  });
  return matched.length > 0 ? matched : inCategory;
}
