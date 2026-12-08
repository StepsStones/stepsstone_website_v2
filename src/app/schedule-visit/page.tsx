"use client";

import React, { useState } from "react";
import {
  Car,
  MapPin,
  CheckCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { allProjects, contactInfo } from "@/data/site-data";

export default function ScheduleVisitPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    project: "viraam-2",
    date: "",
    timeSlot: "10:00 AM - 12:00 PM",
    needCab: false,
    pickupLocation: "",
    notes: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const ongoingAndUpcoming = allProjects.filter((p) => p.status !== "completed");

  return (
    <div className="w-full bg-[#fbf9f5] min-h-screen">
      {/* Banner */}
      <section className="relative pt-36 pb-20 bg-[#121413] text-white border-b border-stone-800">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/70 via-stone-900 to-black" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <span className="text-xs uppercase tracking-[0.25em] text-amber-400 font-semibold block mb-2">
            On-Ground Experience
          </span>
          <h1 className="font-serif-luxury text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-white mb-4">
            Schedule a Personal Site Visit
          </h1>
          <p className="text-base text-stone-300 font-light max-w-2xl leading-relaxed">
            Experience our sample residences, inspect the neighborhood infrastructure, and review CMDA/DTCP legal approvals with our senior project consultant.
          </p>
        </div>
      </section>

      {/* Main Section */}
      <section className="py-20 md:py-28 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: What to Expect & Perks (5 cols) */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white p-8 rounded-sm border border-stone-200/80 shadow-xs space-y-6">
              <h2 className="font-serif-luxury text-2xl font-normal text-stone-900">
                The StepsStone Visit Experience
              </h2>
              <p className="text-xs text-stone-600 leading-relaxed font-light">
                We respect your time. Every site visit is private, scheduled at your convenience, and accompanied by an experienced technical advisor.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-3.5 p-3.5 bg-stone-50 rounded-xs border border-stone-100">
                  <Car className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-xs uppercase tracking-wider font-semibold text-stone-900">
                      Complimentary Cab Pickup
                    </h3>
                    <p className="text-xs text-stone-600 mt-0.5">
                      Door-to-door cab assistance arranged upon request across Chennai metropolitan area.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-3.5 bg-stone-50 rounded-xs border border-stone-100">
                  <ShieldCheck className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-xs uppercase tracking-wider font-semibold text-stone-900">
                      Transparent Document Verification
                    </h3>
                    <p className="text-xs text-stone-600 mt-0.5">
                      Inspect parent title documents, DTCP/CMDA sanction orders, and TNRERA registration kits.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-3.5 bg-stone-50 rounded-xs border border-stone-100">
                  <MapPin className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-xs uppercase tracking-wider font-semibold text-stone-900">
                      Neighborhood &amp; Connectivity Tour
                    </h3>
                    <p className="text-xs text-stone-600 mt-0.5">
                      Real-time assessment of proximity to schools, hospitals, metro stations, and highways.
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-stone-100 flex items-center gap-3 text-xs text-stone-600">
                <Phone className="w-4 h-4 text-emerald-700" />
                <span>Visit Coordinator: </span>
                <a href={`tel:${contactInfo.phones[0].number}`} className="font-semibold text-stone-900">
                  {contactInfo.phones[0].number}
                </a>
              </div>
            </div>
          </div>

          {/* Right: Booking Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="bg-white p-8 sm:p-12 rounded-sm border border-stone-200/80 shadow-md">
              <span className="text-xs uppercase tracking-[0.25em] text-[#d97706] font-semibold block mb-2">
                Appointment Reservation
              </span>
              <h2 className="font-serif-luxury text-3xl font-normal text-stone-900 mb-2">
                Book Your Guided Site Visit
              </h2>
              <p className="text-stone-600 text-sm font-light mb-8">
                Choose your preferred project and timing. Our site coordinator will confirm your slot immediately.
              </p>

              {submitted ? (
                <div className="py-12 text-center">
                  <div className="w-16 h-16 bg-emerald-100 text-[#1b4332] rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  <h3 className="font-serif-luxury text-2xl font-normal text-stone-900 mb-2">
                    Site Visit Confirmed!
                  </h3>
                  <p className="text-stone-600 text-sm max-w-md mx-auto mb-4">
                    Thank you, <strong>{formData.name}</strong>. Your site inspection appointment has been booked. A confirmation SMS with directions and site manager contact has been sent to {formData.phone}.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="text-xs uppercase tracking-wider font-semibold text-[#1b4332] underline cursor-pointer"
                  >
                    Book Another Visit
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-stone-600 font-semibold mb-2">
                      Select Project to Visit *
                    </label>
                    <select
                      value={formData.project}
                      onChange={(e) => setFormData({ ...formData, project: e.target.value })}
                      required
                      className="w-full px-4 py-3 border border-stone-200 rounded-xs text-sm text-stone-800 focus:outline-none focus:border-[#1b4332]"
                    >
                      {ongoingAndUpcoming.map((proj) => (
                        <option key={proj.slug} value={proj.slug}>
                          {proj.name} &mdash; {proj.location} ({proj.category})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-stone-600 font-semibold mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Anand Sundaram"
                        className="w-full px-4 py-3 border border-stone-200 rounded-xs text-sm focus:outline-none focus:border-[#1b4332]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-stone-600 font-semibold mb-2">
                        Mobile Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 93828 93828"
                        className="w-full px-4 py-3 border border-stone-200 rounded-xs text-sm focus:outline-none focus:border-[#1b4332]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-stone-600 font-semibold mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="anand@example.com"
                        className="w-full px-4 py-3 border border-stone-200 rounded-xs text-sm focus:outline-none focus:border-[#1b4332]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-stone-600 font-semibold mb-2">
                        Preferred Date *
                      </label>
                      <input
                        type="date"
                        required
                        value={formData.date}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        className="w-full px-4 py-3 border border-stone-200 rounded-xs text-sm text-stone-800 focus:outline-none focus:border-[#1b4332]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-stone-600 font-semibold mb-2">
                      Preferred Time Slot
                    </label>
                    <select
                      value={formData.timeSlot}
                      onChange={(e) => setFormData({ ...formData, timeSlot: e.target.value })}
                      className="w-full px-4 py-3 border border-stone-200 rounded-xs text-sm text-stone-800 focus:outline-none focus:border-[#1b4332]"
                    >
                      <option value="10:00 AM - 12:00 PM">Morning (10:00 AM &ndash; 12:00 PM)</option>
                      <option value="12:00 PM - 02:00 PM">Midday (12:00 PM &ndash; 02:00 PM)</option>
                      <option value="02:00 PM - 04:00 PM">Afternoon (02:00 PM &ndash; 04:00 PM)</option>
                      <option value="04:00 PM - 06:00 PM">Evening (04:00 PM &ndash; 06:00 PM)</option>
                    </select>
                  </div>

                  {/* Cab Assistance Checkbox */}
                  <div className="p-4 bg-stone-50 rounded-xs border border-stone-200">
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.needCab}
                        onChange={(e) => setFormData({ ...formData, needCab: e.target.checked })}
                        className="w-4 h-4 text-[#1b4332] rounded-xs border-stone-300 focus:ring-[#1b4332]"
                      />
                      <span className="text-xs uppercase tracking-wider text-stone-800 font-semibold">
                        Request Complimentary Cab Pickup &amp; Drop
                      </span>
                    </label>
                    {formData.needCab && (
                      <div className="mt-3">
                        <input
                          type="text"
                          value={formData.pickupLocation}
                          onChange={(e) => setFormData({ ...formData, pickupLocation: e.target.value })}
                          placeholder="Enter your pickup area / landmark in Chennai"
                          className="w-full px-3 py-2 text-xs border border-stone-200 bg-white rounded-xs focus:outline-none focus:border-[#1b4332]"
                        />
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-stone-600 font-semibold mb-2">
                      Notes / Questions (Optional)
                    </label>
                    <textarea
                      rows={3}
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      placeholder="Any specific configurations or requirements you'd like us to prepare in advance..."
                      className="w-full px-4 py-3 border border-stone-200 rounded-xs text-sm focus:outline-none focus:border-[#1b4332] resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 bg-[#1b4332] text-white hover:bg-[#2d6a4f] transition-colors text-xs uppercase tracking-widest font-semibold rounded-xs shadow-md cursor-pointer"
                  >
                    Confirm My Site Visit Appointment
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
