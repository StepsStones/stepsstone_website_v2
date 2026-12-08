export type DirectoryTabId =
  | "apartments"
  | "plots"
  | "senior-living"
  | "popular-searches"
  | "trending-articles";

export interface DirectoryLink {
  label: string;
  href: string;
}

export interface DirectoryColumn {
  heading?: string;
  links: DirectoryLink[];
}

export interface DirectoryTab {
  id: DirectoryTabId;
  label: string;
  columns: DirectoryColumn[];
}

export const DIRECTORY_TABS: DirectoryTab[] = [
  {
    id: "apartments",
    label: "Apartments",
    columns: [
      {
        heading: "ONGOING PROJECTS",
        links: [
          {
            label: "StepsStone Viraam 2",
            href: "/project/viraam-2",
          },
        ],
      },
      {
        heading: "UPCOMING PROJECTS",
        links: [
          {
            label: "StepsStone Mogappair West",
            href: "/project/mogappair-west",
          },
        ],
      },
      {
        heading: "COMPLETED PROJECTS",
        links: [
          {
            label: "StepsStone Vatsa Amaze",
            href: "/project/vatsa-amaze",
          },
          {
            label: "StepsStone Vatsa 4 AVM",
            href: "/project/vatsa-4-avm",
          },
          {
            label: "StepsStone SRD Enclave",
            href: "/project/srd-enclave",
          },
          {
            label: "StepsStone Arithaa",
            href: "/project/artithaa",
          },
          {
            label: "StepsStone Mahathes",
            href: "/project/mahathes",
          },
          {
            label: "StepsStone Ananthaya",
            href: "/project/ananthaya",
          },
          {
            label: "StepsStone Laasya",
            href: "/project/laasya",
          },
          {
            label: "StepsStone Vatsa III",
            href: "/project/vatsa-3",
          },
          {
            label: "StepsStone Vatsa Elite",
            href: "/project/vatsa-elite",
          },
          {
            label: "StepsStone Viraam",
            href: "/project/viraam",
          },
        ],
      },
    ],
  },
  {
    id: "plots",
    label: "Plots",
    columns: [
      {
        heading: "ONGOING PROJECTS",
        links: [
          {
            label: "StepsStone Srinivasa Palms – Thiruvidanthai",
            href: "/project/srinivasa-palms-thiruvidanthai",
          },
          {
            label: "StepsStone Srinivasa Palms – Thiruvidanthai Phase 2",
            href: "/project/srinivasa-palms-thiruvidanthai-ph-2",
          },
          {
            label: "StepsStone Secret Auraa",
            href: "/project/secret-auraa",
          },
          {
            label: "StepsStone Secret Auraa – Phase 2",
            href: "/project/secret-auraa-phase-2",
          },
          {
            label: "StepsStone Secret Auraa – Phase 3",
            href: "/project/secret-auraa-phase-3",
          },
          {
            label: "StepsStone One Aaero – Sunguvarchatram",
            href: "/project/one-aaero",
          },
          {
            label: "StepsStone One Aaero – Sunguvarchatram Phase II",
            href: "/project/one-aaero-phase-2",
          },
          {
            label: "StepsStone One Aaero – Sunguvarchatram Phase III",
            href: "/project/one-aaero-phase-3",
          },
          {
            label: "StepsStone Aero Square",
            href: "/project/aero-square",
          },
          {
            label: "StepsStone Vista",
            href: "/project/vista-kolathur",
          },
        ],
      },
      {
        heading: "UPCOMING PROJECTS",
        links: [
          {
            label: "StepsStone Avarta Resort – Phase 2",
            href: "/project/avarta-resort-phase-2",
          },
        ],
      },
      {
        heading: "COMPLETED PROJECTS",
        links: [
          {
            label: "StepsStone Srinivasa Palms – Thirumazhisai",
            href: "/project/srinivasa-palms-thirumazhisai",
          },
          {
            label: "StepsStone Srinivasa Palms – Kelambakkam",
            href: "/project/srinivasa-palms-kelambakkam",
          },
          {
            label: "StepsStone Srinivasa Palms – Kovalam",
            href: "/project/srinivasa-palms-kovalam",
          },
          {
            label: "StepsStone Srinivasa Palms – Thiruninravur",
            href: "/project/srinivasa-palms-thiruninravur",
          },
          {
            label: "StepsStone Srinivasa Palms – Poonamallee",
            href: "/project/srinivasa-palms-poonamallee",
          },
          {
            label: "StepsStone Srinivasa Palms – Singaperumal Koil, Phase 1",
            href: "/project/srinivasa-palms-singaperumal-koil-phase-1",
          },
          {
            label: "StepsStone Srinivasa Palms – Singaperumal Koil, Phase 2",
            href: "/project/srinivasa-palms-singaperumal-koil-phase-2",
          },
          {
            label: "StepsStone Cloud 9",
            href: "/project/cloud-9",
          },
          {
            label: "StepsStone Avarta Resort",
            href: "/project/avarta-resort-ecr",
          },
          {
            label: "StepsStone Vatsa Vivid",
            href: "/project/vatsa-vivid",
          },
        ],
      },
    ],
  },
  {
    id: "senior-living",
    label: "Senior Living",
    columns: [
      {
        heading: "ONGOING PROJECTS",
        links: [
          {
            label: "StepsStone Aalam – Pollachi",
            href: "/project/aalam-pollachi-phase2",
          },
        ],
      },
      {
        heading: "UPCOMING PROJECTS",
        links: [
          {
            label: "StepsStone Aalam – Coimbatore",
            href: "/project/aalam-coimbatore",
          },
        ],
      },
      {
        heading: "COMPLETED PROJECTS",
        links: [
          {
            label: "StepsStone Aalam – Nemam",
            href: "/project/aalam-nemam",
          },
          {
            label: "StepsStone Aalam Phase 1 – Pollachi",
            href: "/project/aalam-pollachi-phase1",
          },
        ],
      },
    ],
  },
  {
    id: "popular-searches",
    label: "Popular Searches",
    columns: [
      {
        heading: "APARTMENTS & CHENNAI",
        links: [
          {
            label: "Flats for Sale in Chennai",
            href: "/apartments",
          },
          {
            label: "Flats for Sale in Porur",
            href: "/apartments/porur",
          },
          {
            label: "Flats for Sale in Kattupakkam",
            href: "/apartments/kattupakkam",
          },
          {
            label: "Plots for Sale in Chennai",
            href: "/plots",
          },
        ],
      },
      {
        heading: "SUBURBAN CORRIDORS",
        links: [
          {
            label: "Plots for Sale in Thirumazhisai",
            href: "/plots/thirumazhisai",
          },
          {
            label: "Plots for Sale in Poonamallee",
            href: "/plots/poonamallee",
          },
          {
            label: "Plots for Sale in Kattupakkam",
            href: "/plots/kattupakkam",
          },
          {
            label: "Plots for Sale in ECR",
            href: "/plots/east-coast-road-ecr",
          },
        ],
      },
      {
        heading: "GROWTH HUBS",
        links: [
          {
            label: "Plots for Sale in Sunguvarchatram",
            href: "/plots/sunguvarchatram",
          },
          {
            label: "Plots for Sale in Kovalam",
            href: "/plots/kovalam",
          },
          {
            label: "Plots for Sale in Thiruvidanthai",
            href: "/plots/thiruvidanthai",
          },
          {
            label: "Plots for Sale in Parandur",
            href: "/plots/parandur",
          },
        ],
      },
    ],
  },
  {
    id: "trending-articles",
    label: "Trending Articles",
    columns: [
      {
        heading: "GROWTH & INVESTMENT",
        links: [
          {
            label:
              "Sunguvarchatram Real Estate: Industrial Growth & Land Trends",
            href: "/blog/industrial-development-driving-growth-in-sunguvarchatram",
          },
          {
            label:
              "Best Rental Investment Property in India: Key Factors for ROI",
            href: "/blog/best-investment-in-property",
          },
        ],
      },
      {
        heading: "LIFESTYLE & LIVING",
        links: [
          {
            label:
              "Best Real Estate Amenities That Improve Daily Apartment Life",
            href: "/blog/list-of-amenities-for-apartments",
          },
        ],
      },
      {
        heading: "BUYING GUIDES",
        links: [
          {
            label: "ECR vs OMR Chennai: Which Plot Investment Wins",
            href: "/blog/ecr-or-omr-which-is-better",
          },
        ],
      },
    ],
  },
];
