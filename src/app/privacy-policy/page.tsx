import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Privacy Policy | StepsStone Promoters",
  description: "Privacy Policy for StepsStone Promoters Pvt. Ltd., Chennai.",
};

export default function PrivacyPolicyPage() {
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
          Privacy Policy
        </h1>
        <div className="text-stone-300 space-y-4 text-sm sm:text-base leading-relaxed font-light">
          <p>
            StepsStone Promoters Pvt. Ltd. values your privacy and is dedicated to protecting your personal information. Any information collected during your site visits, enquiry forms, or consultation requests is used strictly to provide you with property details, site tour appointments, and related real estate advisory.
          </p>
          <p>
            We do not sell, rent, or distribute your personal data to unauthorized third parties. All communications comply with applicable Indian privacy standards and RERA guidelines.
          </p>
          <p>
            For any queries regarding this policy, reach us directly at sales@stepsstone.in or call +91 93828 93828.
          </p>
        </div>
      </div>
    </main>
  );
}
