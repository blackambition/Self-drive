/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Compass, Shield, HelpCircle, FileText, AlertTriangle, MessageSquare, ShieldCheck, Heart, Sparkles } from "lucide-react";
import AIChatBot from "./AIChatBot";

export default function PlanTripView() {
  const [activeTab, setActiveTab] = useState<"advisor" | "handbook" | "safety">("advisor");

  return (
    <div id="plan-trip-view" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 animate-in fade-in duration-300">
      {/* Header */}
      <div className="space-y-2 max-w-2xl border-b border-brand-charcoal/10 pb-6">
        <span className="text-brand-terracotta font-sans font-bold text-[10px] uppercase tracking-[0.3em] block">Travel Hub</span>
        <h1 className="font-serif text-3xl sm:text-4xl font-light text-brand-charcoal leading-tight">
          Kunene <span className="italic font-normal">Trip Planner Hub</span>
        </h1>
        <p className="text-xs sm:text-sm text-brand-charcoal/60 leading-relaxed font-sans mt-3">
          Get prepared for Kaokoland's demanding environments. Chat with our local AI Travel Advisor, or read our vetted field guides on 4x4 overland safety and Himba cultural etiquette.
        </p>
      </div>

      {/* Tabs Selector */}
      <div className="flex border-b border-brand-charcoal/10 gap-2 sm:gap-6">
        <button
          onClick={() => setActiveTab("advisor")}
          className={`flex items-center space-x-2 py-3 border-b-2 font-bold text-[10px] uppercase tracking-widest transition-all cursor-pointer ${
            activeTab === "advisor"
              ? "border-brand-terracotta text-brand-terracotta"
              : "border-transparent text-brand-charcoal/40 hover:text-brand-charcoal"
          }`}
        >
          <Sparkles className="w-4 h-4" />
          <span className="hidden sm:inline">Interactive AI Travel Planner</span>
          <span className="inline sm:hidden">AI Planner</span>
        </button>
        <button
          onClick={() => setActiveTab("handbook")}
          className={`flex items-center space-x-2 py-3 border-b-2 font-bold text-[10px] uppercase tracking-widest transition-all cursor-pointer ${
            activeTab === "handbook"
              ? "border-brand-terracotta text-brand-terracotta"
              : "border-transparent text-brand-charcoal/40 hover:text-brand-charcoal"
          }`}
        >
          <FileText className="w-4 h-4" />
          <span className="hidden sm:inline">Cultural & Etiquette Handbook</span>
          <span className="inline sm:hidden">Culture</span>
        </button>
        <button
          onClick={() => setActiveTab("safety")}
          className={`flex items-center space-x-2 py-3 border-b-2 font-bold text-[10px] uppercase tracking-widest transition-all cursor-pointer ${
            activeTab === "safety"
              ? "border-brand-terracotta text-brand-terracotta"
              : "border-transparent text-brand-charcoal/40 hover:text-brand-charcoal"
          }`}
        >
          <Shield className="w-4 h-4" />
          <span className="hidden sm:inline">4x4 Overland Safety Guide</span>
          <span className="inline sm:hidden">4x4 Safety</span>
        </button>
      </div>

      {/* Main Content Area */}
      <div className="pt-2">
        {activeTab === "advisor" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Embedded AI Chatbot (Full screen) */}
            <div className="lg:col-span-2">
              <AIChatBot isFloating={false} />
            </div>

            {/* Quick Helper Tips Panel */}
            <div className="space-y-6">
              <div className="bg-brand-cream border border-brand-charcoal/10 p-6 space-y-4">
                <h3 className="font-serif font-bold text-brand-charcoal text-base flex items-center space-x-2">
                  <MessageSquare className="w-5 h-5 text-brand-terracotta" />
                  <span>How to use the Advisor</span>
                </h3>
                <p className="text-brand-charcoal/70 text-xs leading-relaxed font-sans">
                  Our customized Travel Planner model is pre-loaded with comprehensive Kaokoland road logs, Himba custom policies, and campsite databases.
                </p>
                <div className="space-y-3.5 text-xs text-brand-charcoal/65 font-sans leading-relaxed">
                  <p>&bull; <strong>Ask about specific roads</strong>: "Is the road from Opuwo to Epupa Falls okay for a standard SUV?"</p>
                  <p>&bull; <strong>Ask about packing</strong>: "How much fuel and water should I pack for Marienfluss Valley?"</p>
                  <p>&bull; <strong>Ask about Himba custom etiquette</strong>: "What traditional gifts should I purchase in Opuwo?"</p>
                  <p>&bull; <strong>Ask about water availability</strong>: "Where can I find safe water taps near Purros?"</p>
                </div>
              </div>

              <div className="border border-brand-charcoal/10 p-6 space-y-3 bg-white/40">
                <div className="flex items-center space-x-2 text-brand-terracotta">
                  <ShieldCheck className="w-5 h-5" />
                  <h4 className="font-serif font-bold text-xs sm:text-sm text-brand-charcoal">Vetted by Experts</h4>
                </div>
                <p className="text-[11px] text-brand-charcoal/50 leading-relaxed font-sans">
                  All recommendations provided by our AI Travel Planner are routinely audited against current overland safety codes, dry-season rainfall logs, and official Ministry guidelines in Opuwo, Namibia.
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === "handbook" && (
          <div className="bg-white border border-brand-charcoal/10 p-6 sm:p-10 space-y-8 max-w-4xl animate-in fade-in duration-300">
            <div className="space-y-3 border-b border-brand-charcoal/10 pb-6">
              <h2 className="font-serif text-2xl sm:text-3xl font-light text-brand-charcoal">Himba Etiquette & <span className="italic font-normal text-brand-terracotta">Cultural Stewardship</span></h2>
              <p className="text-xs sm:text-sm text-brand-charcoal/60 leading-relaxed font-sans mt-2">
                The Himba people (semi-nomadic pastoralists of Kaokoland) hold sacred social customs and spiritual ties. To make your interaction supportive and memorable, review our official Stewardship Charter.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-2">
              <div className="space-y-2">
                <h3 className="font-serif font-bold text-brand-charcoal text-base">1. Okuruwo (The Sacred Ancestral Fire)</h3>
                <p className="text-brand-charcoal/70 text-xs sm:text-sm leading-relaxed font-sans">
                  At the heart of any Himba homestead sits the *Okuruwo* (Ancestral Fire). It represents the portal to the ancestors. Walkways between the headman's dome hut and the livestock kraal contain invisible spiritual boundaries that visitors must never step across. Always allow your guide to lead the way and introduce you properly.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="font-serif font-bold text-brand-charcoal text-base">2. Traditional Gifts over Handouts</h3>
                <p className="text-brand-charcoal/70 text-xs sm:text-sm leading-relaxed font-sans">
                  Avoid handing out sweets, coins, or toys directly to kids. This creates a begging culture, divides families, and introduces tooth decay. Instead, buy our community tour packs or bring staple cooking supplies (maize meal, oil, salt, tea) to the headman, who distributes them fairly.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="font-serif font-bold text-brand-charcoal text-base">3. Respectful Photography</h3>
                <p className="text-brand-charcoal/70 text-xs sm:text-sm leading-relaxed font-sans">
                  The Himba's elegant hair-braids, red-ochre *otjize* paste, and detailed jewelry are exquisite. Always ask before snapping images. Pointing your camera or asking your translator: "May I take a photo?" is courteous. Share the camera preview to build beautiful smiles!
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="font-serif font-bold text-brand-charcoal text-base">4. Purchasing Handcrafted Art</h3>
                <p className="text-brand-charcoal/70 text-xs sm:text-sm leading-relaxed font-sans">
                  Himba craftswomen carve incredible wooden headrests, make copper anklets, and weave ochre jewelry. Purchasing directly from the artisan cooperative provides them direct, independent income. Never barter aggressively; their prices are humble and sustain families.
                </p>
              </div>
            </div>

            <div className="bg-brand-cream border border-brand-charcoal/10 p-5 flex items-start space-x-3 text-xs text-brand-charcoal">
              <Heart className="w-5 h-5 text-brand-terracotta shrink-0 mt-0.5" />
              <p className="leading-relaxed font-sans">
                <strong>Our Promise:</strong> Every booking made via Kunene Trails guarantees direct donation offsets to Opuwo cooperatives. We fund village schools, cover dry-season well repairs, and distribute bulk food crates fairly.
              </p>
            </div>
          </div>
        )}

        {activeTab === "safety" && (
          <div className="bg-white border border-brand-charcoal/10 p-6 sm:p-10 space-y-8 max-w-4xl animate-in fade-in duration-300">
            <div className="space-y-3 border-b border-brand-charcoal/10 pb-6">
              <h2 className="font-serif text-2xl sm:text-3xl font-light text-brand-charcoal">Kaokoland 4x4 Expedition & <span className="italic font-normal text-brand-terracotta">Terrain Safety</span></h2>
              <p className="text-xs sm:text-sm text-brand-charcoal/60 leading-relaxed font-sans mt-2">
                Kaokoland is a breathtaking region, but it is one of Africa's most rugged and remote locations. There is zero cell service, fuel is scarce, and water is rare. Use our safety logs to secure your overlanding vehicle.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-2">
              <div className="space-y-2 border-l-2 border-brand-terracotta/40 pl-4">
                <div className="flex items-center space-x-2 text-brand-charcoal">
                  <AlertTriangle className="w-5 h-5 text-brand-terracotta" />
                  <h3 className="font-serif font-bold text-base">1. Tyre Deflation & Air Pressure</h3>
                </div>
                <p className="text-brand-charcoal/70 text-xs sm:text-sm leading-relaxed font-sans">
                  Standard tar-road tyre pressure (2.2+ bar) will lead to severe stone punctures on Kunene's sharp quartz. Deflate to <strong>1.6 bar</strong> on corrugated gravel, and drop to <strong>1.1 - 1.3 bar</strong> when crawling on rocky passes or driving deep Kalahari sand. This cushions your suspension and doubles traction.
                </p>
              </div>

              <div className="space-y-2 border-l-2 border-brand-terracotta/40 pl-4">
                <div className="flex items-center space-x-2 text-brand-charcoal">
                  <AlertTriangle className="w-5 h-5 text-brand-terracotta" />
                  <h3 className="font-serif font-bold text-base">2. Water Calculations & Survival</h3>
                </div>
                <p className="text-brand-charcoal/70 text-xs sm:text-sm leading-relaxed font-sans">
                  Carry at least <strong>10 liters of drinking water per person per day</strong>. If you plan to spend 5 days in the Marienfluss Valley, pack a minimum of 70 liters. Store water in durable internal jerry cans, never on external roof racks where tree branches or heat can crack them.
                </p>
              </div>

              <div className="space-y-2 border-l-2 border-brand-terracotta/40 pl-4">
                <div className="flex items-center space-x-2 text-brand-charcoal">
                  <AlertTriangle className="w-5 h-5 text-brand-terracotta" />
                  <h3 className="font-serif font-bold text-base">3. Fuel Management</h3>
                </div>
                <p className="text-brand-charcoal/70 text-xs sm:text-sm leading-relaxed font-sans">
                  Opuwo is the last reliable fuel station for unleaded petrol and 50ppm diesel. When driving in heavy sand or using 4x4 low gears, your engine's consumption can double. Pack 2-3 extra metal jerry cans (40-60L) to guarantee safe return routes.
                </p>
              </div>

              <div className="space-y-2 border-l-2 border-brand-terracotta/40 pl-4">
                <div className="flex items-center space-x-2 text-brand-charcoal">
                  <AlertTriangle className="w-5 h-5 text-brand-terracotta" />
                  <h3 className="font-serif font-bold text-base">4. Van Zyl's Pass Guidelines</h3>
                </div>
                <p className="text-brand-charcoal/70 text-xs sm:text-sm leading-relaxed font-sans">
                  Van Zyl's Pass is a legendary 4x4 extreme crawl track. It must <strong>ONLY be driven from East to West</strong>. Attempting to ascend it (West to East) is dangerous, ruins the road surface, and causes vehicle roll-back. Never attempt it in a single vehicle convoy.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
