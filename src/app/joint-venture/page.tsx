import { Metadata } from "next";
import Link from "next/link";
import {
  TrendingUp,
  Scale,
  Award,
  Phone,
} from "lucide-react";
import { contactInfo } from "@/data/site-data";
import { SectionTitle } from "@/components/ui/SectionTitle";

export const metadata: Metadata = {
  title: "Joint Venture & Land Development Partnerships | StepsStone Chennai",
  description:
    "Partner with StepsStone Promoters for Joint Development of residential land, plots, and apartments across Chennai. Maximize land asset value with 100% transparency.",
};

export default function JointVenturePage() {
  return (
    <div className="w-full bg-[#fbf9f5] min-h-screen">
      {/* Banner */}
      <section className="relative pt-36 pb-20 bg-[#121413] text-white border-b border-stone-800">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/70 via-stone-900 to-black" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <span className="text-xs uppercase tracking-[0.25em] text-amber-400 font-semibold block mb-2">
            Landowners Strategic Forum
          </span>
          <h1 className="font-serif-luxury text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-white mb-4">
            Joint Venture &amp; Development
          </h1>
          <p className="text-base text-stone-300 font-light max-w-2xl leading-relaxed">
            Unlock the maximum economic potential of your prime land parcels. Collaborate with Chennai&apos;s trusted brand known for transparent contracts and rapid execution.
          </p>
        </div>
      </section>

      {/* Main Section */}
      <section className="py-20 md:py-28 max-w-7xl mx-auto px-6">
        <SectionTitle
          subtitle="Mutual Prosperity"
          title="Transforming Land Into Enduring Wealth"
          description="With over 23 years of construction excellence and 105+ delivered developments, StepsStone provides landowners with unmatched security, superior built-up area ratios, and timely monetization."
          align="center"
          className="max-w-3xl mx-auto mb-16"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-sm border border-stone-200/80 shadow-xs card-hover-lift">
            <div className="w-12 h-12 rounded-sm bg-emerald-50 text-[#1b4332] flex items-center justify-center mb-6 border border-emerald-100">
              <TrendingUp className="w-6 h-6" />
            </div>
            <h3 className="font-serif-luxury text-xl font-normal text-stone-900 mb-3">
              Maximum Value Realization
            </h3>
            <p className="text-xs text-stone-600 leading-relaxed font-light">
              We leverage modern architectural space planning and high FSI utilization to optimize saleable area, ensuring superior financial yields compared to outright land sales.
            </p>
          </div>

          <div className="bg-white p-8 rounded-sm border border-stone-200/80 shadow-xs card-hover-lift">
            <div className="w-12 h-12 rounded-sm bg-amber-50 text-amber-700 flex items-center justify-center mb-6 border border-amber-100">
              <Scale className="w-6 h-6" />
            </div>
            <h3 className="font-serif-luxury text-xl font-normal text-stone-900 mb-3">
              Equitable &amp; Clear Agreements
            </h3>
            <p className="text-xs text-stone-600 leading-relaxed font-light">
              Our Joint Development Agreements (JDA) are vetted by leading legal luminaries with balanced clauses, transparent revenue-sharing, and zero hidden covenants.
            </p>
          </div>

          <div className="bg-white p-8 rounded-sm border border-stone-200/80 shadow-xs card-hover-lift">
            <div className="w-12 h-12 rounded-sm bg-teal-50 text-teal-700 flex items-center justify-center mb-6 border border-teal-100">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="font-serif-luxury text-xl font-normal text-stone-900 mb-3">
              Fast-Track Approvals &amp; Sales
            </h3>
            <p className="text-xs text-stone-600 leading-relaxed font-light">
              An in-house liaising team ensures swift CMDA, DTCP, and RERA sanctions. Our established marketing engine guarantees rapid sales velocity and milestone payments.
            </p>
          </div>
        </div>

        {/* Land Submission Proposal Box */}
        <div className="mt-20 bg-white border border-stone-200/80 p-8 sm:p-12 rounded-sm shadow-md">
          <div className="max-w-3xl mx-auto text-center">
            <span className="text-xs uppercase tracking-[0.25em] text-[#d97706] font-semibold block mb-2">
              Landowner Proposal Desk
            </span>
            <h2 className="font-serif-luxury text-3xl font-normal text-stone-900 mb-4">
              Submit Your Land Details for Evaluation
            </h2>
            <p className="text-stone-600 text-sm font-light mb-8">
              We actively seek land parcels of 2 Grounds to 50+ Acres in Chennai, ECR, Porur, Poonamallee, Tambaram, and Coimbatore for apartments, plots, and retirement communities.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link
                href="/contact"
                className="px-8 py-3.5 bg-[#1b4332] text-white text-xs uppercase tracking-wider font-semibold rounded-xs hover:bg-[#2d6a4f] transition-colors"
              >
                Submit Land Proposal Online
              </Link>
              <a
                href={`tel:${contactInfo.phones[0].number}`}
                className="px-8 py-3.5 border border-stone-300 text-stone-800 text-xs uppercase tracking-wider font-semibold rounded-xs hover:bg-stone-50 transition-colors flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4 text-emerald-700" />
                <span>Call JV Director: {contactInfo.phones[0].number}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
