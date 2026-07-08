/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Compass, Users, Droplets, BookOpen, Star, Sparkles, Heart } from "lucide-react";
import { IMAGES } from "../data";

export default function AboutView() {
  const stewardshipMetrics = [
    {
      percentage: "60%",
      title: "Direct Community Wages & Village Fund Grants",
      description: "Allocated to purchasing traditional gifts of respect, village compensation, and direct cash disbursements to participating families.",
      icon: Users,
      color: "bg-brand-terracotta",
    },
    {
      percentage: "25%",
      title: "Water Wells & Solar Pump Maintenance",
      description: "Direct funding to repairing solar-powered water borehole pumps in hyper-arid conservancies around Purros and Marienfluss.",
      icon: Droplets,
      color: "bg-brand-terracotta",
    },
    {
      percentage: "15%",
      title: "Operations, Translations & Guiding Tools",
      description: "Covers local guide accreditation courses, translation salaries, GPX logging equipment, and admin costs at our Opuwo headquarters.",
      icon: Compass,
      color: "bg-brand-charcoal",
    },
  ];

  const teamMembers = [
    {
      name: "Uarije Karutja",
      role: "Co-Founder & Chief Translator",
      bio: "Born in a traditional homestead near Opuwo, Uarije has spent his life bridging Himba traditions and responsible tourism. He designs all cultural itineraries.",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150",
    },
    {
      name: "Johannes Ruiter",
      role: "Co-Founder & 4x4 Expedition Lead",
      bio: "An overland veteran who has logged over 80,000 km of Kaokoland tracks. Johannes handles satellite safety, route logging, and GPX accuracy.",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150",
    },
  ];

  return (
    <div id="about-view" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16 animate-in fade-in duration-300">
      {/* 1. Header Hero Story */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <span className="inline-flex items-center space-x-2 border border-brand-charcoal/10 text-brand-terracotta px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest bg-brand-cream/40">
            <Compass className="w-3.5 h-3.5" />
            <span>Our Origin Story</span>
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-light text-brand-charcoal leading-tight">
            Founded in Opuwo, <span className="italic font-normal text-brand-terracotta">Anchored in Kaokoland</span>
          </h1>
          <p className="text-brand-charcoal/70 text-sm sm:text-base leading-relaxed font-sans">
            Kunene Trails was born in 2021 from a simple conversation under a mopane tree in Opuwo. Co-founders Uarije (an accredited Himba translator) and Johannes (an overland 4x4 guide) realized that while international travelers loved Kaokoland, very little tourism revenue actually reached the remote *ongandas* (homesteads) or funded local conservancies.
          </p>
          <p className="text-brand-charcoal/70 text-sm sm:text-base leading-relaxed font-sans">
            We decided to build a specialty stewardship brand. Our mission is to open Kaokoland’s rugged valleys to self-drive adventurers while establishing strict codes of cultural respect and direct financial sharing that sustain our community.
          </p>
        </div>

        <div className="overflow-hidden h-96 border border-brand-charcoal/10 relative">
          <img
            src={IMAGES.himbaVillage}
            alt="Himba Village Visit"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-brand-charcoal/5" />
        </div>
      </section>

      {/* 2. Visual Revenue Allocation Dashboard */}
      <section className="bg-brand-cream border border-brand-charcoal/10 p-8 sm:p-12 space-y-10">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <span className="text-brand-terracotta font-sans font-bold text-[10px] uppercase tracking-[0.3em] block">Financial Transparency</span>
          <h2 className="font-serif text-2xl sm:text-3xl font-light text-brand-charcoal">
            How Your Booking <span className="italic font-normal">Funds Support Kunene</span>
          </h2>
          <p className="text-xs sm:text-sm text-brand-charcoal/60 font-sans leading-relaxed">
            We operate with complete, auditable economic transparency. Here is exactly where every N$ (Namibian Dollar) of your tour booking or route purchase goes:
          </p>
        </div>

        {/* Custom Visual Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-2">
          {stewardshipMetrics.map((item, idx) => {
            const IconComponent = item.icon;
            return (
              <div
                key={idx}
                className="bg-white border border-brand-charcoal/10 p-6 space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  {/* Icon and percentage */}
                  <div className="flex items-center justify-between">
                    <div className="w-9 h-9 border border-brand-charcoal/10 text-brand-terracotta flex items-center justify-center">
                      <IconComponent className="w-4 h-4" />
                    </div>
                    <span className="font-mono text-2xl font-bold text-brand-charcoal">{item.percentage}</span>
                  </div>

                  {/* Visual progress bar */}
                  <div className="w-full bg-brand-charcoal/5 h-1">
                    <div className={`${item.color} h-full`} style={{ width: item.percentage }} />
                  </div>

                  <h3 className="font-serif font-bold text-brand-charcoal text-sm sm:text-base leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-brand-charcoal/60 text-xs leading-relaxed font-sans">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="border-t border-brand-charcoal/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-brand-charcoal/40 font-bold uppercase tracking-widest">
          <span>&bull; Registered Namibian Community Conservancy Partner</span>
          <span>&bull; Annual audit logs published openly every October</span>
        </div>
      </section>

      {/* 3. Core Founders Team */}
      <section className="space-y-10">
        <div className="text-center space-y-3">
          <span className="text-brand-terracotta font-sans font-bold text-[10px] uppercase tracking-[0.3em] block">Founders</span>
          <h2 className="font-serif text-2xl sm:text-3xl font-light text-brand-charcoal">Meet our <span className="italic font-normal">Opuwo Basecamp Team</span></h2>
          <p className="text-xs sm:text-sm text-brand-charcoal/60 max-w-xl mx-auto font-sans leading-relaxed">
            We are a small, hyper-focused team with decades of combined experience guiding, translating, and overlanding across Kaokoland.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-4xl mx-auto">
          {teamMembers.map((member, idx) => (
            <div
              key={idx}
              className="bg-white border border-brand-charcoal/10 p-6 flex flex-col sm:flex-row items-center sm:items-start gap-5 text-center sm:text-left"
            >
              <img
                src={member.avatar}
                alt={member.name}
                className="w-20 h-20 object-cover border border-brand-charcoal/10 shrink-0"
                referrerPolicy="no-referrer"
              />
              <div className="space-y-2">
                <div>
                  <h3 className="font-serif font-bold text-brand-charcoal text-base leading-none">{member.name}</h3>
                  <span className="text-[9px] text-brand-terracotta font-bold uppercase tracking-widest mt-1.5 block">{member.role}</span>
                </div>
                <p className="text-xs text-brand-charcoal/65 leading-relaxed font-sans">
                  {member.bio}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Support Call-out */}
      <section className="relative bg-brand-charcoal text-white p-8 sm:p-12 text-center space-y-4 overflow-hidden border border-brand-charcoal">
        <div className="relative z-10 max-w-xl mx-auto space-y-4">
          <Heart className="w-8 h-8 text-brand-terracotta mx-auto animate-pulse" />
          <h3 className="font-serif text-xl sm:text-2xl font-light tracking-wide text-brand-cream">Interested in Supporting Our Schools Directly?</h3>
          <p className="text-brand-cream/75 text-xs sm:text-sm leading-relaxed font-sans">
            We coordinate seasonal school-supply donations and water borehole repairs. Contact our co-founders directly for volunteer groups, medical supplies coordination, or tax-deductible donor options.
          </p>
        </div>
      </section>
    </div>
  );
}
