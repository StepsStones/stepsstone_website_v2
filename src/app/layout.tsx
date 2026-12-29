import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { Marcellus, Source_Sans_3 } from "next/font/google";
import "./globals.css";

const displayFont = Marcellus({
  subsets: ["latin"],
  weight: "400",
  variable: "--type-display",
  display: "swap",
});

const bodyFont = Source_Sans_3({
  subsets: ["latin"],
  variable: "--type-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    template: "%s | StepsStone Promoters",
    default: "StepsStone Promoters | Luxury Real Estate Developer in Chennai",
  },
  description:
    "StepsStone Promoters Pvt. Ltd. is Chennai's trusted luxury developer with 23+ years of integrity, 105+ completed landmarks, and 5,700+ happy families. Discover bespoke apartments, ECR villa plots, and Aalam senior living.",
  keywords: [
    "StepsStone Promoters",
    "Luxury Apartments Chennai",
    "Villa Plots in ECR",
    "Senior Living Chennai",
    "Aalam Senior Living",
    "Viraam 2 Porur",
    "Secret Auraa ECR",
    "Srinivasa Palms",
    "Chennai Real Estate Developer",
  ],
  authors: [{ name: "StepsStone Promoters Pvt. Ltd." }],
  metadataBase: new URL("https://stepsstone.in"),
  openGraph: {
    title: "StepsStone Promoters | 23+ Years of Architectural Integrity",
    description:
      "Over 105+ projects delivered across Chennai. Explore premier apartments, DTCP/CMDA villa plots, and luxury retirement communities.",
    url: "https://stepsstone.in",
    siteName: "StepsStone Promoters",
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${displayFont.variable} ${bodyFont.variable} h-full scroll-smooth`}>
      <body id="top" className="min-h-full flex flex-col bg-[#080b09] text-white antialiased selection:bg-amber-400 selection:text-stone-950">
        <Header />
        <div className="flex-1 w-full flex flex-col">{children}</div>
        <Footer />
        <MobileBottomNav />
        <CustomCursor />
      </body>
    </html>
  );
}
