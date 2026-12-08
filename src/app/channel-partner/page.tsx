import { Metadata } from "next";
import {
  Percent,
  Sparkles,
  FileCheck2,
  ShieldCheck,
} from "lucide-react";
import { SectionTitle } from "@/components/ui/SectionTitle";

export const metadata: Metadata = {
  title: "Channel Partner Network & Broker Portal | StepsStone Chennai",
  description:
    "Join the StepsStone Channel Partner Network. Priority access to premium apartments and ECR plot projects, attractive commissions, sales collaterals, and fast payouts.",
};

export default function ChannelPartnerPage() {
  return (
    <div className="w-full bg-[#fbf9f5] min-h-screen">
      {/* Banner */}
      <section className="relative pt-36 pb-20 bg-[#121413] text-white border-b border-stone-800">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/70 via-stone-900 to-black" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <span className="text-xs uppercase tracking-[0.25em] text-amber-400 font-semibold block mb-2">
            Broker &amp; Agency Synergy
          </span>
          <h1 className="font-serif-luxury text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-white mb-4">
            Channel Partner Network
          </h1>
          <p className="text-base text-stone-300 font-light max-w-2xl leading-relaxed">
            Partner with one of Chennai&apos;s most respected real estate builders. Offer your clients verified, RERA-approved properties with transparent commission terms and dedicated sales support.
          </p>
        </div>
      </section>

      {/* Main Section */}
      <section className="py-20 md:py-28 max-w-7xl mx-auto px-6">
        <SectionTitle
          subtitle="Collaborative Growth"
          title="The StepsStone Partner Advantage"
          description="We regard our Channel Partners as vital brand ambassadors. Join hundreds of successful brokers and agencies across South India."
          align="center"
          className="max-w-3xl mx-auto mb-16"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-white p-8 rounded-sm border border-stone-200/80 shadow-xs card-hover-lift text-center">
            <div className="w-12 h-12 rounded-sm bg-emerald-50 text-[#1b4332] flex items-center justify-center mx-auto mb-6 border border-emerald-100">
              <Percent className="w-6 h-6" />
            </div>
            <h3 className="font-serif-luxury text-lg font-normal text-stone-900 mb-2">
              Attractive Commission
            </h3>
            <p className="text-xs text-stone-600 leading-relaxed font-light">
              Highly competitive slab-based payouts with milestone bonuses for top-performing partners.
            </p>
          </div>

          <div className="bg-white p-8 rounded-sm border border-stone-200/80 shadow-xs card-hover-lift text-center">
            <div className="w-12 h-12 rounded-sm bg-amber-50 text-amber-700 flex items-center justify-center mx-auto mb-6 border border-amber-100">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="font-serif-luxury text-lg font-normal text-stone-900 mb-2">
              Priority Inventory Access
            </h3>
            <p className="text-xs text-stone-600 leading-relaxed font-light">
              Early-bird access to newly launched phases, prime corner plots, and penthouse units.
            </p>
          </div>

          <div className="bg-white p-8 rounded-sm border border-stone-200/80 shadow-xs card-hover-lift text-center">
            <div className="w-12 h-12 rounded-sm bg-teal-50 text-teal-700 flex items-center justify-center mx-auto mb-6 border border-teal-100">
              <FileCheck2 className="w-6 h-6" />
            </div>
            <h3 className="font-serif-luxury text-lg font-normal text-stone-900 mb-2">
              Marketing Collateral Kit
            </h3>
            <p className="text-xs text-stone-600 leading-relaxed font-light">
              High-resolution 3D walkthroughs, customized digital flyers, floor plans, and video assets.
            </p>
          </div>

          <div className="bg-white p-8 rounded-sm border border-stone-200/80 shadow-xs card-hover-lift text-center">
            <div className="w-12 h-12 rounded-sm bg-stone-100 text-stone-800 flex items-center justify-center mx-auto mb-6 border border-stone-200">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="font-serif-luxury text-lg font-normal text-stone-900 mb-2">
              On-Time Payout Guarantee
            </h3>
            <p className="text-xs text-stone-600 leading-relaxed font-light">
              Direct account credits processed reliably without delays upon booking confirmation.
            </p>
          </div>
        </div>

        {/* Channel Partner Registration Form */}
        <div className="mt-20 max-w-3xl mx-auto bg-white p-8 sm:p-12 rounded-sm border border-stone-200/80 shadow-md">
          <span className="text-xs uppercase tracking-[0.25em] text-[#d97706] font-semibold block mb-2 text-center">
            Empanelment Form
          </span>
          <h2 className="font-serif-luxury text-3xl font-normal text-stone-900 mb-4 text-center">
            Register as an Official StepsStone Channel Partner
          </h2>
          <p className="text-stone-600 text-sm font-light mb-8 text-center">
            Provide your details to initiate verification and receive your partner credentials kit.
          </p>

          <form className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs uppercase tracking-wider text-stone-600 font-semibold mb-2">
                  Agency / Individual Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Realty Prime Solutions"
                  className="w-full px-4 py-3 border border-stone-200 rounded-xs text-sm focus:outline-none focus:border-[#1b4332]"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-stone-600 font-semibold mb-2">
                  Contact Person *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. K. Murugan"
                  className="w-full px-4 py-3 border border-stone-200 rounded-xs text-sm focus:outline-none focus:border-[#1b4332]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs uppercase tracking-wider text-stone-600 font-semibold mb-2">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="+91 98400 12345"
                  className="w-full px-4 py-3 border border-stone-200 rounded-xs text-sm focus:outline-none focus:border-[#1b4332]"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-stone-600 font-semibold mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  placeholder="partner@realtyprime.com"
                  className="w-full px-4 py-3 border border-stone-200 rounded-xs text-sm focus:outline-none focus:border-[#1b4332]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs uppercase tracking-wider text-stone-600 font-semibold mb-2">
                  RERA Agent Registration Number (Optional)
                </label>
                <input
                  type="text"
                  placeholder="TNRERA/AG/..."
                  className="w-full px-4 py-3 border border-stone-200 rounded-xs text-sm focus:outline-none focus:border-[#1b4332]"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-stone-600 font-semibold mb-2">
                  Primary Operating Region
                </label>
                <select className="w-full px-4 py-3 border border-stone-200 rounded-xs text-sm text-stone-700 focus:outline-none focus:border-[#1b4332]">
                  <option value="Chennai West">Chennai West (Porur, Poonamallee)</option>
                  <option value="ECR / OMR">ECR / OMR Coastal Corridors</option>
                  <option value="Chennai Central">Chennai Central &amp; South</option>
                  <option value="Coimbatore">Coimbatore &amp; Pollachi</option>
                  <option value="All Regions">All Tamil Nadu</option>
                </select>
              </div>
            </div>

            <button
              type="button"
              className="w-full py-4 bg-[#1b4332] text-white hover:bg-[#2d6a4f] transition-colors text-xs uppercase tracking-widest font-semibold rounded-xs shadow-md cursor-pointer"
            >
              Submit Empanelment Application
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
