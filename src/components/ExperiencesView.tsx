/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Star, Clock, Users, MapPin, Globe, Check, X, Calendar, ArrowLeft, Heart, ShoppingCart } from "lucide-react";
import { experiences } from "../data";
import { Experience } from "../types";
import { useCurrency } from "./CurrencyContext";
import CurrencySelector from "./CurrencySelector";

interface ExperiencesViewProps {
  selectedId: string | null;
  setSelectedId: (id: string | null) => void;
  onAddToCart: (product: any, date: string, guests: number) => void;
}

export default function ExperiencesView({
  selectedId,
  setSelectedId,
  onAddToCart,
}: ExperiencesViewProps) {
  const { formatPrice } = useCurrency();

  // Listing state
  const [categoryFilter, setCategoryFilter] = useState<string>("All");
  const [priceFilter, setPriceFilter] = useState<number>(6000); // Max budget limit

  // Product page state
  const [bookingDate, setBookingDate] = useState("");
  const [bookingGuests, setBookingGuests] = useState(1);
  const [showBookingSuccess, setShowBookingSuccess] = useState(false);

  // Filter experiences
  const filteredExperiences = experiences.filter((exp) => {
    const matchesCategory = categoryFilter === "All" || exp.category === categoryFilter;
    const matchesPrice = exp.priceNad <= priceFilter;
    return matchesCategory && matchesPrice;
  });

  // Handle Detail Page selection
  const selectedExp = experiences.find((exp) => exp.id === selectedId);

  const handleBookingSubmit = (e: React.FormEvent, exp: Experience) => {
    e.preventDefault();
    if (!bookingDate) return;
    
    onAddToCart(exp, bookingDate, bookingGuests);
    setShowBookingSuccess(true);
    setTimeout(() => {
      setShowBookingSuccess(false);
    }, 3000);
  };

  // If viewing details of a specific Experience
  if (selectedExp) {
    const exp = selectedExp;
    const totalCost = exp.priceNad * bookingGuests;

    return (
      <div id="experience-detail-page" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10 animate-in fade-in duration-300">
        {/* Back Button */}
        <button
          onClick={() => setSelectedId(null)}
          className="flex items-center space-x-2 text-brand-charcoal/60 hover:text-brand-terracotta font-bold text-[10px] uppercase tracking-[0.2em] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Experiences</span>
        </button>

        {/* Title Header */}
        <div className="space-y-3">
          <div className="flex items-center space-x-3 text-xs">
            <span className="bg-brand-charcoal text-white text-[9px] font-bold uppercase tracking-widest px-2.5 py-1.5">
              {exp.category}
            </span>
            <span className="flex items-center space-x-1 text-xs text-brand-charcoal/50 font-medium">
              <MapPin className="w-3.5 h-3.5 text-brand-terracotta" />
              <span>{exp.location}</span>
            </span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-light text-brand-charcoal leading-tight">
            {exp.title.split(" with ")[0]} <span className="italic font-normal text-brand-terracotta">{exp.title.includes(" with ") ? `with ${exp.title.split(" with ")[1]}` : ""}</span>
          </h1>
        </div>

        {/* Images Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 h-96 overflow-hidden border border-brand-charcoal/10">
            <img
              src={exp.image}
              alt={exp.title}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="hidden md:flex flex-col gap-6 h-96">
            {exp.gallery.slice(1, 3).map((imgUrl, idx) => (
              <div key={idx} className="flex-1 overflow-hidden border border-brand-charcoal/10">
                <img
                  src={imgUrl || "https://picsum.photos/seed/kunenegallery/400/300"}
                  alt={`${exp.title} Gallery ${idx}`}
                  className="w-full h-full object-cover hover:scale-103 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Content Layout (Main info / Sidebar Booking card) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Main Info Column */}
          <div className="lg:col-span-2 space-y-10">
            {/* Short quick stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-6 border-y border-brand-charcoal/10">
              <div className="space-y-1">
                <span className="block text-[9px] text-brand-charcoal/40 uppercase tracking-widest font-bold">Duration</span>
                <span className="font-semibold text-brand-charcoal text-xs sm:text-sm flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-brand-terracotta" />
                  {exp.duration}
                </span>
              </div>
              <div className="space-y-1">
                <span className="block text-[9px] text-brand-charcoal/40 uppercase tracking-widest font-bold">Max Group Size</span>
                <span className="font-semibold text-brand-charcoal text-xs sm:text-sm flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-brand-terracotta" />
                  {exp.maxGroupSize} Guests
                </span>
              </div>
              <div className="space-y-1">
                <span className="block text-[9px] text-brand-charcoal/40 uppercase tracking-widest font-bold">Languages</span>
                <span className="font-semibold text-brand-charcoal text-xs sm:text-sm flex items-center gap-1.5">
                  <Globe className="w-4 h-4 text-brand-terracotta" />
                  {exp.languages.slice(0, 2).join(", ")}
                </span>
              </div>
              <div className="space-y-1">
                <span className="block text-[9px] text-brand-charcoal/40 uppercase tracking-widest font-bold">Client Rating</span>
                <span className="font-semibold text-brand-charcoal text-xs sm:text-sm flex items-center gap-1">
                  <Star className="w-4 h-4 text-brand-terracotta fill-current" />
                  {exp.rating} / 5
                </span>
              </div>
            </div>

            {/* Description */}
            <div className="space-y-4">
              <h2 className="font-serif text-2xl font-bold text-brand-charcoal">Experience Overview</h2>
              <p className="text-brand-charcoal/70 text-sm sm:text-base leading-relaxed font-sans">
                {exp.longDescription}
              </p>
            </div>

            {/* Inclusions / Exclusions */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-4">
              <div className="bg-white/40 border border-brand-charcoal/10 p-6 space-y-4">
                <h3 className="font-serif font-bold text-brand-charcoal text-sm sm:text-base flex items-center gap-2">
                  <Check className="w-5 h-5 text-brand-terracotta" />
                  What's Included
                </h3>
                <ul className="space-y-3">
                  {exp.whatsIncluded.map((item, i) => (
                    <li key={i} className="text-xs sm:text-sm text-brand-charcoal/70 flex items-start space-x-2">
                      <span className="text-brand-terracotta shrink-0 font-bold">&bull;</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border border-brand-charcoal/10 p-6 space-y-4">
                <h3 className="font-serif font-bold text-brand-charcoal text-sm sm:text-base flex items-center gap-2">
                  <X className="w-4 h-4 text-brand-charcoal/40" />
                  What's Excluded
                </h3>
                <ul className="space-y-3">
                  {exp.whatsNotIncluded.map((item, i) => (
                    <li key={i} className="text-xs sm:text-sm text-brand-charcoal/55 flex items-start space-x-2">
                      <span className="text-brand-charcoal/30 shrink-0 font-bold">&bull;</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Responsible Notes */}
            <div className="bg-brand-cream border border-brand-charcoal/15 p-6 sm:p-8 space-y-4">
              <h3 className="font-serif font-bold text-brand-charcoal text-base flex items-center gap-2">
                <Globe className="w-5 h-5 text-brand-terracotta" />
                Himba Respect & Photography Etiquette
              </h3>
              <p className="text-brand-charcoal/80 text-xs sm:text-sm leading-relaxed font-sans">
                As a stewardship brand, we follow strict local codes of respect. Please adhere to these village policies during your visit:
              </p>
              <ul className="space-y-2.5">
                {exp.responsibleNotes.map((note, i) => (
                  <li key={i} className="text-xs text-brand-charcoal/75 flex items-start space-x-2">
                    <span className="text-brand-terracotta shrink-0 font-bold font-serif">&bull;</span>
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Guide Bio */}
            <div className="border-t border-brand-charcoal/10 pt-8 flex flex-col sm:flex-row items-center sm:items-start gap-4">
              <img
                src={exp.guideProfile.avatar}
                alt={exp.guideProfile.name}
                className="w-16 h-16 rounded-full object-cover shrink-0 border border-brand-charcoal/10"
                referrerPolicy="no-referrer"
              />
              <div className="space-y-2 text-center sm:text-left">
                <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-2">
                  <h4 className="font-serif font-bold text-brand-charcoal text-sm sm:text-base">Your Local Guide: {exp.guideProfile.name}</h4>
                  <span className="text-[9px] bg-brand-charcoal/5 text-brand-terracotta font-bold uppercase tracking-widest px-2 py-0.5 rounded-sm w-max mx-auto sm:mx-0">
                    Accredited translator
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-brand-charcoal/60 leading-relaxed font-sans">
                  {exp.guideProfile.bio}
                </p>
              </div>
            </div>
          </div>

          {/* Sidebar Booking Card */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 bg-white border border-brand-charcoal/10 p-6 space-y-6">
              <div className="flex items-start justify-between border-b border-brand-charcoal/5 pb-4">
                <div className="space-y-1">
                  <span className="block text-[9px] text-brand-charcoal/40 uppercase tracking-widest font-bold">Booking Price</span>
                  <div className="flex items-baseline space-x-1">
                    <span className="font-mono text-xl sm:text-2xl font-bold text-brand-terracotta">{formatPrice(exp.priceNad)}</span>
                    <span className="text-brand-charcoal/40 text-[10px]">/ guest</span>
                  </div>
                </div>
                <div className="flex flex-col items-end space-y-1">
                  <span className="text-[9px] text-brand-charcoal/40 uppercase tracking-widest font-bold">Currency</span>
                  <CurrencySelector showIcon={false} />
                </div>
              </div>

              {/* Booking Form */}
              <form onSubmit={(e) => handleBookingSubmit(e, exp)} className="space-y-4">
                {/* Date Picker */}
                <div className="space-y-1.5">
                  <label className="block text-[9px] font-bold uppercase tracking-widest text-brand-charcoal/50">
                    Select Tour Date
                  </label>
                  <input
                    type="date"
                    required
                    min="2026-07-09"
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                    className="w-full bg-brand-cream/40 border border-brand-charcoal/10 focus:border-brand-terracotta focus:outline-hidden py-2.5 px-3.5 text-xs rounded-none"
                  />
                </div>

                {/* Guest Count */}
                <div className="space-y-1.5">
                  <label className="block text-[9px] font-bold uppercase tracking-widest text-brand-charcoal/50">
                    Number of Guests
                  </label>
                  <select
                    value={bookingGuests}
                    onChange={(e) => setBookingGuests(parseInt(e.target.value))}
                    className="w-full bg-brand-cream/40 border border-brand-charcoal/10 focus:border-brand-terracotta focus:outline-hidden py-2.5 px-3 text-xs rounded-none"
                  >
                    {[...Array(exp.maxGroupSize)].map((_, i) => (
                      <option key={i + 1} value={i + 1}>
                        {i + 1} {i + 1 === 1 ? "Guest" : "Guests"}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Dynamic total Cost */}
                {bookingDate && (
                  <div className="border-t border-brand-charcoal/10 pt-4 flex items-center justify-between text-xs font-semibold text-brand-charcoal">
                    <span>Total Cost ({bookingGuests} {bookingGuests > 1 ? "guests" : "guest"}):</span>
                    <span className="font-mono text-base font-bold text-brand-terracotta">{formatPrice(totalCost)}</span>
                  </div>
                )}

                {/* Added Success Banner */}
                {showBookingSuccess && (
                  <div className="bg-emerald-50 border border-emerald-200 p-3 text-xs text-emerald-800 flex items-center gap-2 animate-in fade-in zoom-in-95">
                    <span className="w-4 h-4 rounded-full bg-emerald-600 flex items-center justify-center text-white shrink-0 font-bold text-[10px]">&check;</span>
                    <div>
                      <p className="font-bold">Added to Booking Cart!</p>
                      <p className="text-[10px] text-emerald-600">Open cart in header to complete.</p>
                    </div>
                  </div>
                )}

                {/* CTA buttons */}
                <button
                  type="submit"
                  className="w-full bg-brand-charcoal hover:bg-brand-terracotta text-white font-bold py-3.5 px-4 flex items-center justify-center space-x-2 uppercase text-[10px] tracking-widest transition-colors cursor-pointer rounded-none"
                >
                  <ShoppingCart className="w-4 h-4" />
                  <span>Add to Booking</span>
                </button>
              </form>

              {/* Safety/Guarantee Strip */}
              <div className="border-t border-brand-charcoal/10 pt-4 space-y-2 text-[10px] text-brand-charcoal/40 leading-relaxed">
                <p>&bull; Free cancellation up to 48 hours prior to start.</p>
                <p>&bull; Secure payment and certified village reception guides.</p>
                <p>&bull; 100% Weather Guarantee: Immediate full refund if river crossing impassable.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ELSE: Render Listing Grid
  return (
    <div id="experiences-list-page" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-in fade-in duration-300">
      {/* Page Title */}
      <div className="space-y-2 max-w-2xl border-b border-brand-charcoal/10 pb-6">
        <span className="text-brand-terracotta font-sans font-bold text-[10px] uppercase tracking-[0.3em] block">Bookable Products</span>
        <h1 className="font-serif text-3xl sm:text-4xl font-light text-brand-charcoal leading-tight">
          Authentic <span className="italic font-normal">Cultural Experiences</span>
        </h1>
        <p className="text-xs sm:text-sm text-brand-charcoal/60 leading-relaxed font-sans mt-3">
          Book community-based encounters led by local translators who ensure safe, respectful, and educational visits that directly support Himba and Kaokoland villages.
        </p>
      </div>

      {/* Interactive Filters Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-4 border-b border-brand-charcoal/10 bg-brand-cream/20 -mx-4 px-4 sm:mx-0 sm:px-0">
        {/* Category Filters */}
        <div className="flex flex-wrap gap-2">
          {["All", "Village Visit", "Cultural Walk", "Craft Workshop", "Storytelling"].map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`px-4 py-2 text-[10px] font-bold uppercase tracking-widest transition-colors cursor-pointer rounded-none ${
                categoryFilter === cat
                  ? "bg-brand-charcoal text-white"
                  : "bg-brand-charcoal/5 text-brand-charcoal hover:bg-brand-charcoal/10"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Price Slider Filter */}
        <div className="flex items-center space-x-3 text-xs">
          <span className="text-brand-charcoal/50 font-bold uppercase tracking-wider text-[10px]">Budget limit:</span>
          <input
            type="range"
            min="700"
            max="6000"
            step="100"
            value={priceFilter}
            onChange={(e) => setPriceFilter(parseInt(e.target.value))}
            className="accent-brand-terracotta h-1 rounded-lg cursor-pointer bg-brand-charcoal/10"
          />
          <span className="font-mono font-bold text-brand-terracotta">{formatPrice(priceFilter)}</span>
        </div>
      </div>

      {/* Products Listing Grid */}
      {filteredExperiences.length === 0 ? (
        <div className="py-20 text-center space-y-3">
          <p className="text-brand-charcoal/40 text-sm">No cultural experiences found matching your filter criteria.</p>
          <button
            onClick={() => { setCategoryFilter("All"); setPriceFilter(6000); }}
            className="text-brand-terracotta font-bold text-[10px] uppercase tracking-widest underline cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredExperiences.map((exp) => (
            <div
              key={exp.id}
              className="group bg-white border border-brand-charcoal/10 hover:border-brand-charcoal/20 transition-all flex flex-col h-full cursor-pointer"
              onClick={() => setSelectedId(exp.id)}
            >
              {/* Card Image */}
              <div className="relative h-52 overflow-hidden shrink-0">
                <img
                  src={exp.image}
                  alt={exp.title}
                  className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute top-4 left-4 bg-brand-charcoal text-white text-[9px] font-bold uppercase tracking-widest px-2.5 py-1.5">
                  {exp.category}
                </span>
              </div>

              {/* Card Details */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2.5">
                  <div className="flex items-center space-x-1">
                    <div className="flex text-brand-terracotta">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 fill-current" />
                      ))}
                    </div>
                    <span className="text-[9px] text-brand-charcoal/40 font-bold uppercase tracking-wider ml-1">({exp.reviewsCount})</span>
                  </div>
                  <h3 className="font-serif font-bold text-brand-charcoal group-hover:text-brand-terracotta transition-colors line-clamp-1 text-lg">
                    {exp.title}
                  </h3>
                  <p className="text-xs text-brand-charcoal/60 line-clamp-2 leading-relaxed">
                    {exp.shortDescription}
                  </p>
                </div>

                <div className="flex items-center justify-between text-xs pt-4 border-t border-brand-charcoal/10">
                  <div className="flex items-center space-x-1.5 text-brand-charcoal/50 font-bold text-[10px] uppercase tracking-wider">
                    <Clock className="w-3.5 h-3.5 text-brand-terracotta" />
                    <span>{exp.duration}</span>
                  </div>
                  <div>
                    <span className="text-[9px] text-brand-charcoal/40 uppercase block tracking-widest text-right">Per guest</span>
                    <span className="font-mono font-bold text-brand-terracotta">{formatPrice(exp.priceNad)}</span>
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
