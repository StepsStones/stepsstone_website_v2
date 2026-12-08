import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Terms and Conditions | StepsStone Promoters",
  description: "Terms and Conditions for StepsStone Promoters Pvt. Ltd., Chennai.",
};

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[#080b09] text-white pt-32 pb-20 px-6">
      <div className="max-w-4xl mx-auto space-y-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#e87324] hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>
        <h1 className="font-serif-luxury text-4xl sm:text-5xl font-normal text-white">
          Terms and Conditions
        </h1>
        <div className="text-stone-300 space-y-4 text-sm sm:text-base leading-relaxed font-light">
          <p>
            Welcome to StepsStone Promoters Pvt. Ltd. By accessing this website and scheduling visits or enquiring about our apartments, villa plots, or senior living properties, you agree to comply with our terms and guidelines.
          </p>
          <p>
            All architectural renders, floor plans, dimensions, and specifications are conceptual representations subject to change as required by regulatory authorities or developer discretion under CMDA and RERA compliances.
          </p>
          <p>
            For official bookings, agreement copies, and payment schedules, please consult directly with our authorized sales desk.
          </p>
        </div>
      </div>
    </main>
  );
}
