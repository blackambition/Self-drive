/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Star, MapPin, Check, ArrowLeft, Mail, Phone, Calendar, Send, Compass, MessageSquare, AlertTriangle } from "lucide-react";
import { accommodations } from "../data";
import { Accommodation } from "../types";

interface StaysViewProps {
  selectedId: string | null;
  setSelectedId: (id: string | null) => void;
  onSubmitEnquiry: (enquiry: any) => void;
}

export default function StaysView({
  selectedId,
  setSelectedId,
  onSubmitEnquiry,
}: StaysViewProps) {
  // Listing filter state
  const [typeFilter, setTypeFilter] = useState<string>("All");

  // Booking inquiry form state
  const [enquiryName, setEnquiryName] = useState("");
  const [enquiryEmail, setEnquiryEmail] = useState("");
  const [enquiryDate, setEnquiryDate] = useState("");
  const [enquiryMsg, setEnquiryMsg] = useState("");
  const [enquirySuccess, setEnquirySuccess] = useState(false);

  // Filter listings
  const filteredStays = accommodations.filter((stay) => {
    return typeFilter === "All" || stay.type === typeFilter;
  });

  const selectedStay = accommodations.find((stay) => stay.id === selectedId);

  const handleEnquirySubmit = (e: React.FormEvent, stay: Accommodation) => {
    e.preventDefault();
    if (!enquiryName || !enquiryEmail || !enquiryDate) return;

    onSubmitEnquiry({
      stayId: stay.id,
      stayName: stay.name,
      clientName: enquiryName,
      clientEmail: enquiryEmail,
      date: enquiryDate,
      message: enquiryMsg,
    });

    setEnquirySuccess(true);
    // Clear fields
    setEnquiryName("");
    setEnquiryEmail("");
    setEnquiryDate("");
    setEnquiryMsg("");

    setTimeout(() => {
      setEnquirySuccess(false);
    }, 5000);
  };

  // If viewing details of a specific Accommodation
  if (selectedStay) {
    const stay = selectedStay;
    return (
      <div id="stay-detail-page" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10 animate-in fade-in duration-300">
        {/* Back Button */}
        <button
          onClick={() => setSelectedId(null)}
          className="flex items-center space-x-2 text-brand-charcoal/60 hover:text-brand-terracotta font-bold text-[10px] uppercase tracking-[0.2em] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Stays</span>
        </button>

        {/* Title Header */}
        <div className="space-y-3">
          <div className="flex items-center space-x-3">
            <span className="bg-brand-charcoal text-white text-[9px] font-bold uppercase tracking-widest px-2.5 py-1.5">
              {stay.type}
            </span>
            <span className="flex items-center space-x-1 text-xs text-brand-charcoal/50 font-bold uppercase tracking-wider">
              <MapPin className="w-3.5 h-3.5 text-brand-terracotta" />
              <span>{stay.location}</span>
            </span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-light text-brand-charcoal leading-tight">
            {stay.name.split(" Lodge")[0]} <span className="italic font-normal text-brand-terracotta">{stay.name.includes(" Lodge") ? "Lodge" : stay.name.includes("Campsite") ? "Campsite" : ""}</span>
          </h1>
        </div>

        {/* Image Display */}
        <div className="relative overflow-hidden h-72 sm:h-96 border border-brand-charcoal/10">
          <img
            src={stay.image}
            alt={stay.name}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Core details & inquiry form */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Main Info */}
          <div className="lg:col-span-2 space-y-8">
            {/* Quick specifications */}
            <div className="flex items-center space-x-5 py-4 border-y border-brand-charcoal/10">
              <div className="flex items-center space-x-1">
                <Star className="w-4 h-4 text-brand-terracotta fill-current" />
                <span className="font-bold text-brand-charcoal text-[11px] uppercase tracking-wider">{stay.rating} ({stay.reviewsCount} reviews)</span>
              </div>
              <span className="text-brand-charcoal/20">|</span>
              <div className="text-[11px] font-bold uppercase tracking-wider text-brand-terracotta font-mono">
                Range: {stay.priceNadRange}
              </div>
            </div>

            {/* Description */}
            <div className="space-y-4">
              <h2 className="font-serif text-2xl font-bold text-brand-charcoal">About this Property</h2>
              <p className="text-brand-charcoal/70 text-sm leading-relaxed font-sans">
                {stay.longDescription}
              </p>
            </div>

            {/* Road Clearance warnings */}
            {stay.is4x4Required ? (
              <div className="border border-brand-terracotta/25 bg-brand-terracotta/5 p-6 flex items-start space-x-4">
                <AlertTriangle className="w-5 h-5 text-brand-terracotta shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h4 className="font-serif font-bold text-brand-charcoal text-sm">4x4 High-Clearance Required</h4>
                  <p className="text-brand-charcoal/70 text-xs leading-relaxed font-sans">
                    This lodging is located deep inside the sandy riverbed washes or mountain passes of Kaokoland. It is strictly inaccessible to standard sedans or 2WD vehicles. Underbody ground clearance and low-range 4WD gears are mandatory.
                  </p>
                </div>
              </div>
            ) : (
              <div className="border border-brand-charcoal/10 bg-brand-cream/35 p-6 flex items-start space-x-4">
                <Compass className="w-5 h-5 text-brand-charcoal/45 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h4 className="font-serif font-bold text-brand-charcoal text-sm">2WD Accessible</h4>
                  <p className="text-brand-charcoal/65 text-xs leading-relaxed font-sans">
                    This property sits on or near the main gravel highway. While gravel roads in Namibia are corrugated and dusty, this property is accessible by standard sedan or crossover 2WD vehicles. No heavy 4x4 crawl skills are required.
                  </p>
                </div>
              </div>
            )}

            {/* Facilities / Amenities */}
            <div className="space-y-4">
              <h3 className="font-serif font-bold text-brand-charcoal text-base">Key Facilities & Amenities</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {stay.facilities.map((fac, i) => (
                  <div key={i} className="flex items-center space-x-2.5 p-3 border border-brand-charcoal/10 bg-brand-cream/10">
                    <Check className="w-4 h-4 text-brand-terracotta shrink-0" />
                    <span className="text-xs text-brand-charcoal/75 font-bold uppercase tracking-wider text-[10px]">{fac}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar enquiry form */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 bg-white border border-brand-charcoal/10 p-6 space-y-6">
              <div className="space-y-2">
                <div className="flex items-center space-x-2 text-brand-terracotta">
                  <MessageSquare className="w-4 h-4" />
                  <h3 className="font-serif font-bold text-base text-brand-charcoal">Make Booking Enquiry</h3>
                </div>
                <p className="text-[10px] text-brand-charcoal/45 leading-relaxed">
                  This property's booking pipeline is managed from our Opuwo basecamp office. Submit your preferred dates, and our team will coordinate the availability within 12 hours.
                </p>
              </div>

              {enquirySuccess ? (
                <div className="bg-emerald-50 border border-emerald-200 p-4 text-xs text-emerald-800 space-y-2.5 animate-in fade-in zoom-in-95">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-emerald-600 flex items-center justify-center text-white shrink-0 font-bold font-serif text-[10px]">&check;</span>
                    <h4 className="font-bold font-serif">Inquiry Transmitted!</h4>
                  </div>
                  <p className="text-[10px] text-emerald-700 leading-relaxed">
                    Your lodging request has been successfully queued. A reservation specialist at our Opuwo office will email you the formal invoice and confirmation voucher shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={(e) => handleEnquirySubmit(e, stay)} className="space-y-4">
                  {/* Name */}
                  <div className="space-y-1">
                    <label className="block text-[9px] font-bold uppercase tracking-widest text-brand-charcoal/50">Your Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="Jane Doe"
                      value={enquiryName}
                      onChange={(e) => setEnquiryName(e.target.value)}
                      className="w-full bg-brand-cream/35 border border-brand-charcoal/10 focus:border-brand-terracotta focus:outline-hidden py-2.5 px-3.5 text-xs rounded-none"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-1">
                    <label className="block text-[9px] font-bold uppercase tracking-widest text-brand-charcoal/50">Your Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="jane@example.com"
                      value={enquiryEmail}
                      onChange={(e) => setEnquiryEmail(e.target.value)}
                      className="w-full bg-brand-cream/35 border border-brand-charcoal/10 focus:border-brand-terracotta focus:outline-hidden py-2.5 px-3.5 text-xs rounded-none"
                    />
                  </div>

                  {/* Dates */}
                  <div className="space-y-1">
                    <label className="block text-[9px] font-bold uppercase tracking-widest text-brand-charcoal/50">Target Check-in Date</label>
                    <input
                      type="date"
                      required
                      min="2026-07-09"
                      value={enquiryDate}
                      onChange={(e) => setEnquiryDate(e.target.value)}
                      className="w-full bg-brand-cream/35 border border-brand-charcoal/10 focus:border-brand-terracotta focus:outline-hidden py-2.5 px-3.5 text-xs rounded-none"
                    />
                  </div>

                  {/* Messages */}
                  <div className="space-y-1">
                    <label className="block text-[9px] font-bold uppercase tracking-widest text-brand-charcoal/50">Special requests / Gear questions</label>
                    <textarea
                      rows={3}
                      placeholder="Do you have high-clearance tire rental info? How are the river crossings currently?"
                      value={enquiryMsg}
                      onChange={(e) => setEnquiryMsg(e.target.value)}
                      className="w-full bg-brand-cream/35 border border-brand-charcoal/10 focus:border-brand-terracotta focus:outline-hidden py-2 px-3 text-xs resize-none rounded-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-brand-charcoal hover:bg-brand-terracotta text-white font-bold py-3.5 px-4 flex items-center justify-center space-x-2 uppercase text-[10px] tracking-widest transition-colors cursor-pointer rounded-none"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Free Request</span>
                  </button>
                </form>
              )}

              {/* Direct Details */}
              <div className="border-t border-brand-charcoal/10 pt-4 text-[10px] text-brand-charcoal/40 space-y-1">
                {stay.contactEmail && <p>&bull; Direct: {stay.contactEmail}</p>}
                {stay.websiteUrl && <p>&bull; Site: <a href={stay.websiteUrl} target="_blank" rel="noopener noreferrer" className="underline hover:text-brand-terracotta">{stay.websiteUrl.replace("https://", "")}</a></p>}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Listing Grid
  return (
    <div id="stays-list-page" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-in fade-in duration-300">
      {/* Page Title */}
      <div className="space-y-2 max-w-2xl border-b border-brand-charcoal/10 pb-6">
        <span className="text-brand-terracotta font-sans font-bold text-[10px] uppercase tracking-[0.3em] block">Where to Stay</span>
        <h1 className="font-serif text-3xl sm:text-4xl font-light text-brand-charcoal leading-tight">
          Hand-Picked <span className="italic font-normal">Lodging & Campsites</span>
        </h1>
        <p className="text-xs sm:text-sm text-brand-charcoal/60 leading-relaxed font-sans mt-3">
          Book trusted lodges and community-owned campgrounds in Kaokoland. We highlight 4x4 access clearance, support local conservancy initiatives, and simplify reservations from Opuwo.
        </p>
      </div>

      {/* Filter tab bar */}
      <div className="flex flex-wrap gap-2 py-4 border-b border-brand-charcoal/10 bg-brand-cream/20 -mx-4 px-4 sm:mx-0 sm:px-0">
        {["All", "Lodge", "Community-Run", "Eco-Lodge"].map((stayType) => (
          <button
            key={stayType}
            onClick={() => setTypeFilter(stayType)}
            className={`px-4 py-2 text-[10px] font-bold uppercase tracking-widest transition-colors cursor-pointer rounded-none ${
              typeFilter === stayType
                ? "bg-brand-charcoal text-white"
                : "bg-brand-charcoal/5 text-brand-charcoal hover:bg-brand-charcoal/10"
            }`}
          >
            {stayType === "All" ? "All Accommodation" : stayType}
          </button>
        ))}
      </div>

      {/* Listings Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredStays.map((stay) => (
          <div
            key={stay.id}
            className="group bg-white border border-brand-charcoal/10 hover:border-brand-charcoal/20 transition-all flex flex-col h-full cursor-pointer"
            onClick={() => setSelectedId(stay.id)}
          >
            {/* Card image */}
            <div className="relative h-52 overflow-hidden shrink-0 bg-brand-cream/20">
              <img
                src={stay.image}
                alt={stay.name}
                className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <span className="absolute top-4 left-4 bg-brand-charcoal text-white text-[9px] font-bold uppercase tracking-widest px-2.5 py-1.5">
                {stay.type}
              </span>
            </div>

            {/* Contents details */}
            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-2.5">
                <div className="flex items-center space-x-1">
                  <Star className="w-3.5 h-3.5 text-brand-terracotta fill-current" />
                  <span className="text-[9px] text-brand-charcoal/40 font-bold uppercase tracking-wider ml-1">{stay.rating} ({stay.reviewsCount})</span>
                </div>
                <h3 className="font-serif font-bold text-brand-charcoal group-hover:text-brand-terracotta transition-colors line-clamp-1 text-lg">
                  {stay.name}
                </h3>
                <p className="text-xs text-brand-charcoal/60 line-clamp-2 leading-relaxed">
                  {stay.shortDescription}
                </p>
              </div>

              <div className="flex items-center justify-between text-xs pt-4 border-t border-brand-charcoal/10">
                <div className="flex items-center space-x-1.5 text-brand-charcoal/50 font-bold text-[10px] uppercase tracking-wider">
                  <MapPin className="w-3.5 h-3.5 text-brand-terracotta" />
                  <span className="truncate max-w-[125px]">{stay.location}</span>
                </div>
                <div className="text-right">
                  <span className="text-[9px] text-brand-charcoal/40 uppercase block tracking-widest">Pricing</span>
                  <span className="font-mono font-bold text-brand-terracotta text-xs truncate max-w-[150px]">{stay.priceNadRange.split(" ")[0]}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
