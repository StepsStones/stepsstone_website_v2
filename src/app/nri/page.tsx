import { Metadata } from "next";
import Link from "next/link";
import {
  Globe,
  ShieldCheck,
  Video,
  FileCheck,
  Building,
  CreditCard,
  Phone,
} from "lucide-react";
import { contactInfo } from "@/data/site-data";
import { SectionTitle } from "@/components/ui/SectionTitle";

export const metadata: Metadata = {
  title: "NRI Real Estate Services & Investment Desk | StepsStone Chennai",
  description:
    "Dedicated NRI property desk by StepsStone Promoters. Remote site tours, power of attorney assistance, NRE/NRO banking coordination, and high-yield real estate investments in Chennai.",
};

export default function NRIPage() {
  return (
    <div className="w-full bg-[#fbf9f5] min-h-screen">
      {/* Banner */}
      <section className="relative pt-36 pb-20 bg-[#121413] text-white border-b border-stone-800">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/70 via-stone-900 to-black" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <span className="text-xs uppercase tracking-[0.25em] text-amber-400 font-semibold block mb-2">
            Global Investor Portal
          </span>
          <h1 className="font-serif-luxury text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-white mb-4">
            NRI Property Advisory Desk
          </h1>
          <p className="text-base text-stone-300 font-light max-w-2xl leading-relaxed">
            Empowering Non-Resident Indians to own premium property in Chennai with effortless remote execution, iron-clad legal security, and dedicated single-point relationship officers.
          </p>
        </div>
      </section>

      {/* Main Section */}
      <section className="py-20 md:py-28 max-w-7xl mx-auto px-6">
        <SectionTitle
          subtitle="Seamless Transnational Ownership"
          title="Why Global Indians Choose StepsStone"
          description="We understand the challenges of purchasing real estate from overseas. Our specialized NRI division handles every milestone with complete transparency."
          align="center"
          className="max-w-3xl mx-auto mb-16"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-sm border border-stone-200/80 shadow-xs card-hover-lift">
            <div className="w-12 h-12 rounded-sm bg-emerald-50 text-[#1b4332] flex items-center justify-center mb-6 border border-emerald-100">
              <Video className="w-6 h-6" />
            </div>
            <h3 className="font-serif-luxury text-xl font-normal text-stone-900 mb-3">
              Virtual Live Site Inspections
            </h3>
            <p className="text-xs text-stone-600 leading-relaxed font-light">
              High-definition 360-degree video walk-throughs and drone surveys of project progression, neighborhood connectivity, and construction milestones.
            </p>
          </div>

          <div className="bg-white p-8 rounded-sm border border-stone-200/80 shadow-xs card-hover-lift">
            <div className="w-12 h-12 rounded-sm bg-amber-50 text-amber-700 flex items-center justify-center mb-6 border border-amber-100">
              <FileCheck className="w-6 h-6" />
            </div>
            <h3 className="font-serif-luxury text-xl font-normal text-stone-900 mb-3">
              Power of Attorney &amp; Legal Support
            </h3>
            <p className="text-xs text-stone-600 leading-relaxed font-light">
              End-to-end guidance for Indian Consulate adjudication, drafting PoA instruments, and executing registered title deeds seamlessly.
            </p>
          </div>

          <div className="bg-white p-8 rounded-sm border border-stone-200/80 shadow-xs card-hover-lift">
            <div className="w-12 h-12 rounded-sm bg-teal-50 text-teal-700 flex items-center justify-center mb-6 border border-teal-100">
              <CreditCard className="w-6 h-6" />
            </div>
            <h3 className="font-serif-luxury text-xl font-normal text-stone-900 mb-3">
              NRE / NRO Banking Coordination
            </h3>
            <p className="text-xs text-stone-600 leading-relaxed font-light">
              Direct tie-ups with leading financial institutions for fast-track NRI home loans, FEMA compliance, and transparent remittances.
            </p>
          </div>

          <div className="bg-white p-8 rounded-sm border border-stone-200/80 shadow-xs card-hover-lift">
            <div className="w-12 h-12 rounded-sm bg-stone-100 text-stone-800 flex items-center justify-center mb-6 border border-stone-200">
              <Building className="w-6 h-6" />
            </div>
            <h3 className="font-serif-luxury text-xl font-normal text-stone-900 mb-3">
              Rental &amp; Asset Management
            </h3>
            <p className="text-xs text-stone-600 leading-relaxed font-light">
              Turnkey assistance for finding verified tenants, lease renewals, property upkeep, and ongoing asset management after possession.
            </p>
          </div>

          <div className="bg-white p-8 rounded-sm border border-stone-200/80 shadow-xs card-hover-lift">
            <div className="w-12 h-12 rounded-sm bg-emerald-50 text-emerald-800 flex items-center justify-center mb-6 border border-emerald-100">
              <Globe className="w-6 h-6" />
            </div>
            <h3 className="font-serif-luxury text-xl font-normal text-stone-900 mb-3">
              Timezone-Friendly Communication
            </h3>
            <p className="text-xs text-stone-600 leading-relaxed font-light">
              Dedicated relationship managers available across US, UK, Middle East, and Asia-Pacific time zones via WhatsApp and Zoom.
            </p>
          </div>

          <div className="bg-white p-8 rounded-sm border border-stone-200/80 shadow-xs card-hover-lift">
            <div className="w-12 h-12 rounded-sm bg-amber-50 text-amber-800 flex items-center justify-center mb-6 border border-amber-100">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="font-serif-luxury text-xl font-normal text-stone-900 mb-3">
              TNRERA Registered Security
            </h3>
            <p className="text-xs text-stone-600 leading-relaxed font-light">
              100% adherence to Real Estate Regulatory Authority standards, escrow project accounts, and legally protected buyer rights.
            </p>
          </div>
        </div>

        {/* NRI Consultation CTA Block */}
        <div className="mt-16 bg-[#121413] text-white p-8 sm:p-12 rounded-sm border border-stone-800 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <span className="text-xs uppercase tracking-widest text-amber-400 font-mono block mb-2">
              International Helpline
            </span>
            <h3 className="font-serif-luxury text-2xl sm:text-3xl font-normal text-white mb-2">
              Schedule an NRI Video Consultation
            </h3>
            <p className="text-xs text-stone-400 max-w-xl font-light">
              Connect directly with our NRI Desk Head for customized investment proposals and tax clearance workflows.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 shrink-0">
            <a
              href={`tel:${contactInfo.phones[0].number}`}
              className="px-6 py-3 bg-[#1b4332] hover:bg-[#2d6a4f] text-white text-xs uppercase tracking-wider font-semibold rounded-xs flex items-center gap-2"
            >
              <Phone className="w-4 h-4" />
              <span>{contactInfo.phones[0].number}</span>
            </a>
            <Link
              href="/contact"
              className="px-6 py-3 border border-stone-500 hover:border-white text-white text-xs uppercase tracking-wider font-semibold rounded-xs text-center"
            >
              Submit NRI Query
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
