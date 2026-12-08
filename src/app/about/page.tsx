import { Metadata } from "next";
import { companyInfo } from "@/data/site-data";

export const metadata: Metadata = {
  title: "About Us | StepsStone Promoters",
  description: `Learn about ${companyInfo.name} - ${companyInfo.experience} years of excellence in real estate development across Chennai.`,
};

export default function AboutPage() {
  return (
    <main>
      {/* Hero Banner */}
      <section className="relative h-[40vh] min-h-[300px] flex items-center justify-center bg-gradient-to-br from-[#1A1A1A] via-[#2d3a2d] to-[#1A1A1A]">
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 text-center text-white px-4">
          <p className="text-sm uppercase tracking-[0.3em] text-[#8BC34A] mb-3">Our Story</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-display">
            About StepsStone
          </h1>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-[#2E7D32] font-medium mb-3">Who We Are</p>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A1A] mb-6 font-display">
                Building Dreams Since 2004
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>{companyInfo.description}</p>
                <p>
                  With a presence across {companyInfo.experience} years in the real estate industry, we have successfully delivered
                  105+ landmark projects and created homes for 5,700+ happy families across 4+ popular cities.
                </p>
                <p>
                  Our portfolio spans premium residential apartments, CMDA & DTCP approved residential plots,
                  and specialized senior living communities under the Aalam brand — each designed with our
                  unwavering commitment to quality, transparency, and customer satisfaction.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/5] bg-gradient-to-br from-[#2E7D32]/20 via-[#8BC34A]/10 to-[#E65100]/10 rounded-lg" />
              <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-gradient-to-br from-[#E65100]/20 to-[#E65100]/5 rounded-lg" />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 px-4 bg-[#FAFAF8]">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-white p-10 rounded-lg shadow-sm">
              <h3 className="text-2xl font-bold text-[#1A1A1A] mb-4 font-display">
                Our Mission
              </h3>
              <p className="text-gray-600 leading-relaxed">
                To create exceptional living spaces that offer lasting value, comfort, and joy to every family.
                We are committed to building homes that stand the test of time through quality construction,
                practical design, and customer-first approach.
              </p>
            </div>
            <div className="bg-white p-10 rounded-lg shadow-sm">
              <h3 className="text-2xl font-bold text-[#1A1A1A] mb-4 font-display">
                Our Vision
              </h3>
              <p className="text-gray-600 leading-relaxed">
                To be the most trusted real estate developer in South India, known for our integrity,
                innovation, and commitment to creating communities where families thrive. We envision
                expanding our footprint while maintaining the personal touch that defines StepsStone.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Identity */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-sm uppercase tracking-[0.2em] text-[#2E7D32] font-medium mb-3">Our Identity</p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A1A] mb-12 font-display">
            The StepsStone Brand
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8">
              <div className="w-16 h-16 bg-[#2E7D32]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-[#2E7D32]">▲</span>
              </div>
              <h4 className="font-semibold text-[#1A1A1A] mb-2">The Pyramid</h4>
              <p className="text-gray-500 text-sm">
                Our pyramid symbol represents the company where ascending vertical lines symbolically
                help customers step up to reach their dream homes.
              </p>
            </div>
            <div className="p-8">
              <div className="w-16 h-16 bg-[#2E7D32]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-[#2E7D32]">●</span>
              </div>
              <h4 className="font-semibold text-[#1A1A1A] mb-2">Green — Prosperity</h4>
              <p className="text-gray-500 text-sm">
                Our green color symbolizes constant prosperity for our customers — the growth and
                abundance that comes with owning a StepsStone home.
              </p>
            </div>
            <div className="p-8">
              <div className="w-16 h-16 bg-[#E65100]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-[#E65100]">●</span>
              </div>
              <h4 className="font-semibold text-[#1A1A1A] mb-2">Orange — Trust</h4>
              <p className="text-gray-500 text-sm">
                Our orange color represents hard work, trustworthiness, and transparency — the core
                values that drive every project we undertake.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 px-4 bg-gradient-to-br from-[#2E7D32] to-[#1B5E20] text-white text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 font-display">
            Let&apos;s Build Your Future Together
          </h2>
          <p className="text-white/80 mb-8">
            Visit our office or schedule a site visit to explore our ongoing projects.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/schedule-visit"
              className="inline-block bg-white text-[#2E7D32] px-8 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors"
            >
              Schedule a Visit
            </a>
            <a
              href="/contact"
              className="inline-block border border-white text-white px-8 py-3 rounded-lg font-medium hover:bg-white/10 transition-colors"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
