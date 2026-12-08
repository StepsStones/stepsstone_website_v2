export type JournalCategoryId =
  | "legal-document"
  | "investment"
  | "lifestyle"
  | "buying-guide"
  | "general";

export interface JournalArticle {
  id: string;
  title: string;
  description: string;
  categoryLabel: string;
  url: string;
  image: string;
  imageAlt: string;
}

export interface JournalCategory {
  id: JournalCategoryId;
  number: string;
  label: string;
  articles: JournalArticle[];
}

export const JOURNAL_CATEGORIES: JournalCategory[] = [
  {
    id: "legal-document",
    number: "01",
    label: "Legal Document",
    articles: [
      {
        id: "tslr-patta-online",
        title: "TSLR Patta Online: View Town Survey Land Register in TN",
        description:
          "Need your TSLR patta online? Check our complete guide to viewing the online Town Survey Land Register (TSLR) and Town Survey Field Register in Tamil Nadu.",
        categoryLabel: "Legal Document",
        url: "/blog/view-and-download-tslr-extract-online",
        image: "/images/journal/legal-tslr.webp",
        imageAlt:
          "Architectural property survey documents and brass pen on a walnut desk",
      },
      {
        id: "a-register-tamil-nadu",
        title:
          "What Is an A-Register in Tamil Nadu? Meaning, Purpose and Details Explained",
        description:
          "Understand the meaning and importance of Tamil Nadu’s A-Register. Step-by-step guide to check land registry details, view A-Register online, and download extracts.",
        categoryLabel: "Legal Document",
        url: "/blog/a-register-in-tamil-nadu",
        image: "/images/journal/legal-aregister.webp",
        imageAlt:
          "Archival property deeds and land registry folders in sunlit study",
      },
    ],
  },
  {
    id: "investment",
    number: "02",
    label: "Investment",
    articles: [
      {
        id: "best-rental-investment",
        title: "Best Rental Investment Property in India: Key Factors for ROI",
        description:
          "Maximize your real estate rental investment. Find out how to evaluate location, infrastructure, and yield before choosing your next rental housing investment in India.",
        categoryLabel: "Investment",
        url: "/blog/best-investment-in-property",
        image: "/images/journal/invest-rental.webp",
        imageAlt:
          "Contemporary boutique residential apartment architecture at golden hour",
      },
      {
        id: "invest-without-crores",
        title:
          "Beginner’s Guide: How to Invest in Indian Real Estate Without Crores",
        description:
          "Looking for the best place to invest in real estate? Explore low-capital REIT investing, digital property platforms, and high-yield commercial real estate strategies.",
        categoryLabel: "Investment",
        url: "/blog/invest-in-real-estate",
        image: "/images/journal/invest-realestate.webp",
        imageAlt:
          "Landscaped luxury gated residential villa community at sunset",
      },
    ],
  },
  {
    id: "lifestyle",
    number: "03",
    label: "Lifestyle",
    articles: [
      {
        id: "daily-apartment-amenities",
        title: "Best Real Estate Amenities That Improve Daily Apartment Life",
        description:
          "Not all amenities in residential projects get used. Learn which multifamily amenities and features for rental properties deliver real, everyday convenience.",
        categoryLabel: "Lifestyle",
        url: "/blog/list-of-amenities-for-apartments",
        image: "/images/journal/lifestyle-amenities.webp",
        imageAlt:
          "Sunlit luxury apartment resident lounge with natural stone and indoor greens",
      },
      {
        id: "make-small-spaces-bigger",
        title: "Make Small Spaces Look Bigger on a Budget: Easy Tips",
        description:
          "Skip hiring home renovation contractors. Learn how to transform your space, maximize light, and make your flat renovation feel spacious with no demolition.",
        categoryLabel: "Lifestyle",
        url: "/blog/make-your-space-bigger-on-budget",
        image: "/images/journal/lifestyle-smallspaces.webp",
        imageAlt:
          "Airy minimalist apartment living space with warm oak and natural daylight",
      },
    ],
  },
  {
    id: "buying-guide",
    number: "04",
    label: "Buying Guide",
    articles: [
      {
        id: "ecr-vs-omr-chennai",
        title: "ECR vs OMR Chennai: Which Plot Investment Wins",
        description:
          "Planning OMR vs ECR real estate investment? See the key difference between ECR and OMR in appreciation, buyer demand, and approvals before buying a plot.",
        categoryLabel: "Buying Guide",
        url: "/blog/ecr-or-omr-which-is-better",
        image: "/images/journal/buying-ecr-omr.webp",
        imageAlt:
          "Palm-lined coastal residential boulevard along Chennai ECR",
      },
      {
        id: "poonamallee-real-estate-boom",
        title: "Why Real Estate in Poonamallee Is Booming for Investors",
        description:
          "Looking for property sale in Poonamallee? Learn why Poonamallee properties offer high ROI and explore affordable flats and StepsStone villas in Poonamallee.",
        categoryLabel: "Buying Guide",
        url: "/blog/poonamallee-becoming-a-popular-property-investment-destination",
        image: "/images/journal/buying-poonamallee.webp",
        imageAlt:
          "Modern family-friendly residential villa home with landscaped front garden",
      },
    ],
  },
  {
    id: "general",
    number: "05",
    label: "General",
    articles: [
      {
        id: "sunguvarchatram-industrial-growth",
        title: "Sunguvarchatram Real Estate: Industrial Growth & Land Trends",
        description:
          "From the Sriperumbudur corridor to upcoming airport links, see how industrial real estate is reshaping demand for industrial land and property in Sunguvarchatram.",
        categoryLabel: "General",
        url: "/blog/industrial-development-driving-growth-in-sunguvarchatram",
        image: "/images/journal/general-sunguvarchatram.webp",
        imageAlt:
          "Modern metropolitan highway infrastructure and green corridor in Chennai",
      },
      {
        id: "ecr-tourism-boom",
        title: "ECR Boom: How Tourism is Redefining Properties in ECR",
        description:
          "From luxury resorts to seaside homes, explore how rising tourism drives demand across all properties in ECR and makes ECR real estate a top market to watch.",
        categoryLabel: "General",
        url: "/blog/ecr-boom-how-tourism-is-redefining-properties-in-ecr",
        image: "/images/journal/general-ecr-boom.webp",
        imageAlt:
          "Coastal resort-style residential community overlooking landscaped grounds",
      },
    ],
  },
];
