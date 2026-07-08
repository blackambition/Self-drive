/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Star, Compass, Calendar, Check, ArrowLeft, Heart, ShoppingCart, Download, AlertTriangle, Map } from "lucide-react";
import { selfDriveRoutes } from "../data";
import { SelfDriveRoute, DifficultyLevel } from "../types";
import { useCurrency } from "./CurrencyContext";
import CurrencySelector from "./CurrencySelector";

interface RoutesViewProps {
  selectedId: string | null;
  setSelectedId: (id: string | null) => void;
  onAddRouteToCart: (product: any) => void;
}

export default function RoutesView({
  selectedId,
  setSelectedId,
  onAddRouteToCart,
}: RoutesViewProps) {
  const { formatPrice } = useCurrency();

  // Listing filter states
  const [difficultyFilter, setDifficultyFilter] = useState<string>("All");
  const [durationFilter, setDurationFilter] = useState<string>("All");

  const [showCartSuccess, setShowCartSuccess] = useState(false);

  // Filter routes
  const filteredRoutes = selfDriveRoutes.filter((route) => {
    const matchesDiff = difficultyFilter === "All" || route.difficulty.includes(difficultyFilter);
    const matchesDur =
      durationFilter === "All" ||
      (durationFilter === "Short" && route.durationDays <= 3) ||
      (durationFilter === "Long" && route.durationDays > 3);
    return matchesDiff && matchesDur;
  });

  const selectedRoute = selfDriveRoutes.find((r) => r.id === selectedId);

  const handleBuyClick = (route: SelfDriveRoute) => {
    onAddRouteToCart(route);
    setShowCartSuccess(true);
    setTimeout(() => {
      setShowCartSuccess(false);
    }, 3000);
  };

  // If viewing details of a specific digital route product
  if (selectedRoute) {
    const route = selectedRoute;
    return (
      <div id="route-detail-page" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10 animate-in fade-in duration-300">
        {/* Back Button */}
        <button
          onClick={() => setSelectedId(null)}
          className="flex items-center space-x-2 text-brand-charcoal/60 hover:text-brand-terracotta font-bold text-[10px] uppercase tracking-[0.2em] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Routes</span>
        </button>

        {/* Title Header */}
        <div className="space-y-3">
          <div className="flex items-center space-x-3">
            <span className="bg-brand-charcoal text-white text-[9px] font-bold uppercase tracking-widest px-2.5 py-1.5">
              {route.difficulty}
            </span>
            <span className="text-xs text-brand-charcoal/50 font-bold uppercase tracking-wider flex items-center space-x-2">
              <Compass className="w-3.5 h-3.5 text-brand-terracotta" />
              <span>{route.distanceKm} km</span>
              <span>&bull;</span>
              <Calendar className="w-3.5 h-3.5 text-brand-terracotta" />
              <span>{route.durationDays} Days</span>
            </span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-light text-brand-charcoal leading-tight">
            {route.title.split(" to ")[0]} <span className="italic font-normal text-brand-terracotta">{route.title.includes(" to ") ? `to ${route.title.split(" to ")[1]}` : ""}</span>
          </h1>
        </div>

        {/* Hero Map Preview */}
        <div className="relative overflow-hidden h-72 sm:h-96 border border-brand-charcoal/10">
          <img
            src={route.image}
            alt={route.title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-brand-charcoal/10" />
          <div className="absolute bottom-4 right-4 bg-white border border-brand-charcoal/10 px-4 py-2 flex items-center space-x-2 text-[10px] font-bold uppercase tracking-widest text-brand-charcoal">
            <Map className="w-4 h-4 text-brand-terracotta" />
            <span>GPX + Day Logs Included</span>
          </div>
        </div>

        {/* Core Layout: Description / Day-by-Day vs Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Main Info */}
          <div className="lg:col-span-2 space-y-12">
            {/* Description */}
            <div className="space-y-4">
              <h2 className="font-serif text-2xl font-bold text-brand-charcoal">Itinerary Overview</h2>
              <p className="text-brand-charcoal/70 text-sm sm:text-base leading-relaxed font-sans">
                {route.longDescription}
              </p>
            </div>

            {/* What you get in the digital download */}
            <div className="bg-brand-cream border border-brand-charcoal/15 p-6 sm:p-8 space-y-4">
              <h3 className="font-serif font-bold text-brand-charcoal text-base flex items-center gap-2">
                <Download className="w-5 h-5 text-brand-terracotta" />
                What's Inside Your Digital Package
              </h3>
              <p className="text-brand-charcoal/70 text-xs sm:text-sm leading-relaxed font-sans">
                After checkout, you will receive an automated download link in your email and client panel for immediate offline installation:
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {route.whatsYouGet.map((item, idx) => (
                  <li key={idx} className="text-xs text-brand-charcoal/80 flex items-start space-x-2">
                    <Check className="w-4 h-4 text-brand-terracotta shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Day-by-Day Timeline */}
            <div className="space-y-6">
              <h2 className="font-serif text-2xl font-bold text-brand-charcoal">Day-by-Day Breakdown</h2>
              <div className="relative border-l border-brand-charcoal/10 pl-6 ml-3 space-y-10">
                {route.dayByDayOverview.map((day) => (
                  <div key={day.day} className="relative space-y-3">
                    {/* Bullet marker */}
                    <div className="absolute -left-9.5 top-1 w-6 h-6 rounded-full bg-brand-charcoal text-white font-serif font-bold text-[10px] flex items-center justify-center border-2 border-brand-cream">
                      {day.day}
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <h4 className="font-serif font-bold text-brand-charcoal text-base">
                        {day.title}
                      </h4>
                      <span className="font-mono text-[10px] text-brand-terracotta font-bold uppercase tracking-wider bg-brand-charcoal/5 px-2.5 py-0.5">
                        {day.distance}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-brand-charcoal/70 leading-relaxed font-sans">
                      {day.description}
                    </p>

                    <div className="border border-brand-charcoal/5 bg-brand-cream/35 p-3 text-[11px] text-brand-charcoal/65 font-sans">
                      <span className="text-brand-terracotta font-bold uppercase tracking-wider text-[9px] mr-1">Overland Tip:</span> {day.accommodationSuggestion}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Practical safety checks */}
            <div className="border border-brand-terracotta/25 bg-brand-terracotta/5 p-6 sm:p-8 space-y-4">
              <h3 className="font-serif font-bold text-brand-charcoal text-base flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-brand-terracotta" />
                Critical Preparation Warnings
              </h3>
              <ul className="space-y-3">
                {route.practicalTips.map((tip, idx) => (
                  <li key={idx} className="text-xs text-brand-charcoal/70 flex items-start space-x-2">
                    <span className="text-brand-terracotta shrink-0 font-bold">&bull;</span>
                    <span className="font-sans leading-relaxed">{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Sidebar checkout panel */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 bg-white border border-brand-charcoal/10 p-6 space-y-6">
              <div className="flex items-start justify-between border-b border-brand-charcoal/5 pb-4">
                <div className="space-y-1">
                  <span className="block text-[9px] text-brand-charcoal/40 uppercase tracking-widest font-bold font-sans">Digital Product</span>
                  <div className="flex items-baseline space-x-1">
                    <span className="font-mono text-xl sm:text-2xl font-bold text-brand-terracotta">{formatPrice(route.priceNad)}</span>
                    <span className="text-brand-charcoal/40 text-[10px]">/ one-off download</span>
                  </div>
                </div>
                <div className="flex flex-col items-end space-y-1">
                  <span className="text-[9px] text-brand-charcoal/40 uppercase tracking-widest font-bold font-sans">Currency</span>
                  <CurrencySelector showIcon={false} />
                </div>
              </div>

              {/* Added to Cart Success Banner */}
              {showCartSuccess && (
                <div className="bg-emerald-50 border border-emerald-200 p-3 text-xs text-emerald-800 flex items-center gap-2 animate-in fade-in zoom-in-95">
                  <span className="w-4 h-4 rounded-full bg-emerald-600 flex items-center justify-center text-white shrink-0 font-bold text-[10px]">&check;</span>
                  <div>
                    <p className="font-bold">Added to Booking Cart!</p>
                    <p className="text-[10px] text-emerald-600">Open cart in header to download.</p>
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <button
                onClick={() => handleBuyClick(route)}
                className="w-full bg-brand-charcoal hover:bg-brand-terracotta text-white font-bold py-3.5 px-4 flex items-center justify-center space-x-2 uppercase text-[10px] tracking-widest transition-colors cursor-pointer rounded-none"
              >
                <ShoppingCart className="w-4 h-4" />
                <span>Add Route Package</span>
              </button>

              <div className="border-t border-brand-charcoal/10 pt-4 space-y-3.5 text-[10px] text-brand-charcoal/45 leading-relaxed">
                <div className="flex items-start space-x-2">
                  <Check className="w-4 h-4 text-brand-terracotta shrink-0" />
                  <span>Instant digital email download (PDF, GPX tracker logs)</span>
                </div>
                <div className="flex items-start space-x-2">
                  <Check className="w-4 h-4 text-brand-terracotta shrink-0" />
                  <span>Lifetime itinerary updates & seasonal track log re-downloads</span>
                </div>
                <div className="flex items-start space-x-2">
                  <Check className="w-4 h-4 text-brand-terracotta shrink-0" />
                  <span>30-Day overland guarantee of satisfaction</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Listing Grid
  return (
    <div id="routes-list-page" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-in fade-in duration-300">
      {/* Title */}
      <div className="space-y-2 max-w-2xl border-b border-brand-charcoal/10 pb-6">
        <span className="text-brand-terracotta font-sans font-bold text-[10px] uppercase tracking-[0.3em] block">GPS Itineraries</span>
        <h1 className="font-serif text-3xl sm:text-4xl font-light text-brand-charcoal leading-tight">
          Expert-Planned <span className="italic font-normal">Self-Drive Routes</span>
        </h1>
        <p className="text-xs sm:text-sm text-brand-charcoal/60 leading-relaxed font-sans mt-3">
          Gain professional confidence deep in the Kaokoland tracks. Purchase our comprehensive digital route bundles detailing GPS coordinates, offline maps, fuel warnings, and community camping zones.
        </p>
      </div>

      {/* Filter bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-4 border-b border-brand-charcoal/10 bg-brand-cream/20 -mx-4 px-4 sm:mx-0 sm:px-0">
        <div className="flex flex-wrap gap-2 items-center">
          <span className="text-brand-charcoal/50 font-bold uppercase tracking-wider text-[10px] mr-2">Difficulty:</span>
          {["All", "Easy", "Moderate", "Advanced"].map((diff) => (
            <button
              key={diff}
              onClick={() => setDifficultyFilter(diff)}
              className={`px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest transition-colors cursor-pointer rounded-none ${
                difficultyFilter === diff
                  ? "bg-brand-charcoal text-white"
                  : "bg-brand-charcoal/5 text-brand-charcoal hover:bg-brand-charcoal/10"
              }`}
            >
              {diff}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-2 items-center">
          <span className="text-brand-charcoal/50 font-bold uppercase tracking-wider text-[10px] mr-2">Length:</span>
          {["All", "Short", "Long"].map((dur) => (
            <button
              key={dur}
              onClick={() => setDurationFilter(dur)}
              className={`px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest transition-colors cursor-pointer rounded-none ${
                durationFilter === dur
                  ? "bg-brand-charcoal text-white"
                  : "bg-brand-charcoal/5 text-brand-charcoal hover:bg-brand-charcoal/10"
              }`}
            >
              {dur === "All" ? "All Lengths" : dur === "Short" ? "2-3 Days" : "4+ Days"}
            </button>
          ))}
        </div>
      </div>

      {/* Grid listing */}
      {filteredRoutes.length === 0 ? (
        <div className="py-20 text-center space-y-3">
          <p className="text-brand-charcoal/40 text-sm">No self-drive routes found matching your filter parameters.</p>
          <button
            onClick={() => { setDifficultyFilter("All"); setDurationFilter("All"); }}
            className="text-brand-terracotta font-bold text-[10px] uppercase tracking-widest underline cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {filteredRoutes.map((route) => (
            <div
              key={route.id}
              className="group bg-white border border-brand-charcoal/10 hover:border-brand-charcoal/20 transition-all flex flex-col h-full cursor-pointer"
              onClick={() => setSelectedId(route.id)}
            >
              {/* Thumbnail image */}
              <div className="relative h-56 overflow-hidden shrink-0">
                <img
                  src={route.image}
                  alt={route.title}
                  className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute top-4 left-4 bg-brand-charcoal text-white text-[9px] font-bold uppercase tracking-widest px-2.5 py-1.5">
                  {route.difficulty}
                </span>
              </div>

              {/* Contents details */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center space-x-3 text-[9px] font-bold uppercase tracking-wider text-brand-charcoal/45">
                    <span className="flex items-center space-x-1">
                      <Compass className="w-3.5 h-3.5 text-brand-terracotta" />
                      <span>{route.distanceKm} km</span>
                    </span>
                    <span>&bull;</span>
                    <span className="flex items-center space-x-1">
                      <Calendar className="w-3.5 h-3.5 text-brand-terracotta" />
                      <span>{route.durationDays} Days</span>
                    </span>
                  </div>
                  <h3 className="font-serif font-bold text-brand-charcoal group-hover:text-brand-terracotta transition-colors line-clamp-1 text-lg">
                    {route.title}
                  </h3>
                  <p className="text-xs text-brand-charcoal/60 line-clamp-2 leading-relaxed">
                    {route.shortDescription}
                  </p>
                </div>

                <div className="flex items-center justify-between text-xs pt-4 border-t border-brand-charcoal/10">
                  <span className="text-[9px] text-brand-charcoal/40 font-bold uppercase tracking-widest">
                    Instant GPX Bundle
                  </span>
                  <div>
                    <span className="text-[9px] text-brand-charcoal/40 uppercase block tracking-widest text-right">One-off</span>
                    <span className="font-mono font-bold text-brand-terracotta">{formatPrice(route.priceNad)}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
