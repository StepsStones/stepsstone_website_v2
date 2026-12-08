"use client";

import React, { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle,
} from "lucide-react";
import { contactInfo } from "@/data/site-data";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "General Property Enquiry",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="w-full bg-[#fbf9f5] min-h-screen">
      {/* Banner */}
      <section className="relative pt-36 pb-20 bg-[#121413] text-white border-b border-stone-800">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/70 via-stone-900 to-black" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <span className="text-xs uppercase tracking-[0.25em] text-emerald-400 font-semibold block mb-2">
            Connect With StepsStone
          </span>
          <h1 className="font-serif-luxury text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-white mb-4">
            Contact Corporate Office
          </h1>
          <p className="text-base text-stone-300 font-light max-w-2xl leading-relaxed">
            Our property consultants and relationship managers are ready to assist you with floor plans, pricing sheets, bank clearances, and site visit arrangements.
          </p>
        </div>
      </section>

      {/* Main Grid */}
      <section className="py-20 md:py-28 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Contact Info Cards (5 cols) */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white p-8 rounded-sm border border-stone-200/80 shadow-xs space-y-6">
              <h2 className="font-serif-luxury text-2xl font-normal text-stone-900">
                Corporate Headquarters
              </h2>
              <p className="text-xs text-stone-500 font-light leading-relaxed">
                Centrally located in Choolaimedu, Chennai, welcoming homeowners, investors, and joint venture partners.
              </p>

              <div className="space-y-6 text-sm text-stone-700">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-sm bg-emerald-50 text-[#1b4332] flex items-center justify-center shrink-0 border border-emerald-100">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xs uppercase tracking-wider text-stone-400 font-semibold mb-1">
                      Registered Address
                    </h3>
                    <p className="font-medium text-stone-900 leading-snug">
                      {contactInfo.address.full}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-sm bg-amber-50 text-amber-700 flex items-center justify-center shrink-0 border border-amber-100">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xs uppercase tracking-wider text-stone-400 font-semibold mb-1">
                      Sales &amp; Customer Care
                    </h3>
                    <div className="flex flex-col font-medium text-stone-900">
                      <a href={`tel:${contactInfo.phones[0].number}`} className="hover:text-emerald-700">
                        {contactInfo.phones[0].number}
                      </a>
                      <a href={`tel:${contactInfo.phones[1].number}`} className="hover:text-emerald-700">
                        {contactInfo.phones[1].number}
                      </a>
                      <a href={`tel:${contactInfo.phones[2].number}`} className="hover:text-emerald-700 text-xs text-stone-500 mt-1">
                        Landline: {contactInfo.phones[2].number}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-sm bg-teal-50 text-teal-700 flex items-center justify-center shrink-0 border border-teal-100">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xs uppercase tracking-wider text-stone-400 font-semibold mb-1">
                      Official Correspondence
                    </h3>
                    <div className="flex flex-col font-medium text-stone-900">
                      <a href={`mailto:${contactInfo.emails[0].email}`} className="hover:text-emerald-700">
                        {contactInfo.emails[0].email}
                      </a>
                      <a href={`mailto:${contactInfo.emails[1].email}`} className="hover:text-emerald-700">
                        {contactInfo.emails[1].email}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-sm bg-stone-100 text-stone-700 flex items-center justify-center shrink-0 border border-stone-200">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xs uppercase tracking-wider text-stone-400 font-semibold mb-1">
                      Visiting Hours
                    </h3>
                    <p className="font-medium text-stone-900">
                      Monday &ndash; Sunday: 9:30 AM &ndash; 6:30 PM
                    </p>
                    <span className="text-xs text-stone-500">
                      Open 7 days a week for customer convenience
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Contact Enquiry Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="bg-white p-8 sm:p-12 rounded-sm border border-stone-200/80 shadow-md">
              <span className="text-xs uppercase tracking-[0.25em] text-[#d97706] font-semibold block mb-2">
                Send an Inquiry
              </span>
              <h2 className="font-serif-luxury text-3xl font-normal text-stone-900 mb-2">
                Get in Touch with Our Advisors
              </h2>
              <p className="text-stone-600 text-sm font-light mb-8">
                Fill in your requirements below and our property executive will respond within 24 hours.
              </p>

              {submitted ? (
                <div className="py-12 text-center">
                  <div className="w-16 h-16 bg-emerald-100 text-[#1b4332] rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  <h3 className="font-serif-luxury text-2xl font-normal text-stone-900 mb-2">
                    Enquiry Received
                  </h3>
                  <p className="text-stone-600 text-sm max-w-md mx-auto">
                    Thank you for reaching out to StepsStone Promoters. Our senior advisor will connect with you on the provided number shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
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
                        placeholder="e.g. Ramesh Kumar"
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
                        placeholder="+91 98765 43210"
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
                        placeholder="ramesh@example.com"
                        className="w-full px-4 py-3 border border-stone-200 rounded-xs text-sm focus:outline-none focus:border-[#1b4332]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-stone-600 font-semibold mb-2">
                        Subject / Interest
                      </label>
                      <select
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full px-4 py-3 border border-stone-200 rounded-xs text-sm text-stone-700 focus:outline-none focus:border-[#1b4332]"
                      >
                        <option value="Apartments">Apartment Inquiries (Viraam 2 / Porur)</option>
                        <option value="Plots">Residential Plots (ECR / Secret Auraa / Srinivasa Palms)</option>
                        <option value="Senior Living">Aalam Senior Living (Pollachi / Nemam)</option>
                        <option value="Joint Venture">Joint Venture Proposal (Landowner)</option>
                        <option value="Channel Partner">Channel Partner Collaboration</option>
                        <option value="Other">General Inquiry</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-stone-600 font-semibold mb-2">
                      Your Message / Specific Requirements
                    </label>
                    <textarea
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Share your budget range, preferred location or questions..."
                      className="w-full px-4 py-3 border border-stone-200 rounded-xs text-sm focus:outline-none focus:border-[#1b4332] resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 bg-[#1b4332] text-white hover:bg-[#2d6a4f] transition-colors text-xs uppercase tracking-widest font-semibold rounded-xs shadow-md flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Transmit Message to Corporate Desk</span>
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
