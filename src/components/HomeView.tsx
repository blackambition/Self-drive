/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Compass, Calendar, ArrowRight, ShieldCheck, Mail, MapPin, Star, Sparkles, Check } from "lucide-react";
import { experiences, selfDriveRoutes, blogPosts, products, IMAGES } from "../data";
import { Experience, SelfDriveRoute, Product } from "../types";
import { useCurrency } from "./CurrencyContext";

interface HomeViewProps {
  setTab: (tab: string, data?: any) => void;
  onSelectItem: (id: string) => void;
}

export default function HomeView({ setTab, onSelectItem }: HomeViewProps) {
  const { formatPrice } = useCurrency();
  const [leadEmail, setLeadEmail] = useState("");
  const [leadSubmitted, setLeadSubmitted] = useState(false);

  const handleLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (leadEmail.trim()) {
      setLeadSubmitted(true);
      setLeadEmail("");
    }
  };

  const handleViewDetails = (tab: string, id: string) => {
    onSelectItem(id);
    setTab(tab);
  };

  // Find exact items for the hero blocks to link them up dynamically!
  const heroExperience = experiences.find(e => e.slug.includes("village")) || experiences[0];
  const heroRoute = selfDriveRoutes.find(r => r.slug.includes("epupa")) || selfDriveRoutes[0];

  return (
    <div id="home-view" className="space-y-20 pb-16">
      {/* 1. EDITORIAL SPLIT HERO SECTION */}
      <section id="hero-section" className="border-b border-brand-charcoal/10 bg-brand-cream/30">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 min-h-[calc(100vh-80px)]">
          {/* Left Column: Editorial content */}
          <div className="lg:col-span-7 p-6 sm:p-12 lg:p-16 flex flex-col justify-center border-r border-brand-charcoal/10">
            <div className="mb-6 inline-flex items-center gap-3">
              <div className="h-[1.5px] w-12 bg-brand-terracotta" />
              <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-brand-terracotta">
                Kunene Specialist
              </span>
            </div>

            <h1 className="text-5xl sm:text-7xl lg:text-8xl leading-[0.9] font-serif font-light mb-8 italic text-brand-charcoal">
              Experience <br /> <span className="font-bold not-italic">Himba Culture</span>
            </h1>

            <p className="max-w-md text-base sm:text-lg text-brand-charcoal/70 leading-relaxed mb-10 font-sans">
              Book authentic community-led experiences and expertly curated self-drive expeditions in Namibia’s remote northwest.
            </p>

            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => setTab("experiences")}
                className="border border-brand-charcoal bg-brand-charcoal text-white px-10 py-4 text-[11px] font-bold uppercase tracking-widest hover:bg-brand-terracotta hover:border-brand-terracotta transition-all cursor-pointer"
              >
                Explore Experiences
              </button>
              <button
                onClick={() => setTab("routes")}
                className="border border-brand-charcoal/20 px-10 py-4 text-[11px] font-bold uppercase tracking-widest hover:bg-brand-charcoal hover:text-white transition-all cursor-pointer"
              >
                View Route Maps
              </button>
            </div>

            {/* Editorial Stats */}
            <div className="mt-16 grid grid-cols-3 gap-8 pt-8 border-t border-brand-charcoal/5">
              <div className="flex flex-col gap-2">
                <span className="text-2xl sm:text-3xl font-serif italic text-brand-charcoal">100%</span>
                <span className="text-[10px] font-bold uppercase tracking-widest text-brand-charcoal/40">
                  Community Owned
                </span>
              </div>
              <div className="flex flex-col gap-2">
                <span className="text-2xl sm:text-3xl font-serif italic text-brand-charcoal">12+</span>
                <span className="text-[10px] font-bold uppercase tracking-widest text-brand-charcoal/40">
                  Custom Routes
                </span>
              </div>
              <div className="flex flex-col gap-2">
                <span className="text-2xl sm:text-3xl font-serif italic text-brand-charcoal">4.9</span>
                <span className="text-[10px] font-bold uppercase tracking-widest text-brand-charcoal/40">
                  Traveler Rating
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Visual highlights (2 custom blocks) */}
          <div className="lg:col-span-5 flex flex-col">
            {/* Top Block: Opuwo Cultural Village Stay */}
            <div 
              onClick={() => handleViewDetails("detail-experience", heroExperience.id)}
              className="flex-1 bg-brand-terracotta p-10 relative overflow-hidden flex flex-col justify-between group cursor-pointer min-h-[340px]"
            >
              <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_30%_30%,#fff_0%,transparent_70%)]" />
              <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full border border-white/20 pointer-events-none" />
              
              <div className="relative z-10 self-start">
                <span className="bg-white/20 backdrop-blur-md px-3.5 py-1 text-[10px] font-bold tracking-widest uppercase text-white inline-block">
                  Must Experience
                </span>
              </div>

              <div className="relative z-10 text-white mt-auto space-y-4">
                <h3 className="text-4xl sm:text-5xl font-serif italic leading-tight group-hover:translate-x-1 transition-transform duration-300">
                  Opuwo Cultural <br /> Village Stay
                </h3>
                <div className="flex items-center justify-between border-t border-white/20 pt-4">
                  <div className="flex flex-col">
                    <span className="text-[10px] uppercase tracking-widest opacity-70">From</span>
                    <span className="text-2xl font-bold font-mono">{formatPrice(heroExperience.priceNad)}</span>
                  </div>
                  <span className="bg-white text-brand-charcoal px-6 py-3.5 text-[10px] font-bold uppercase tracking-widest hover:bg-brand-charcoal hover:text-white transition-colors">
                    Book Experience
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom Block: Epupa Falls to Marienfluss Loop */}
            <div 
              onClick={() => handleViewDetails("detail-route", heroRoute.id)}
              className="h-[290px] bg-brand-forest p-10 text-white flex flex-col justify-between group cursor-pointer border-t border-white/10"
            >
              <div>
                <div className="flex justify-between items-start mb-6">
                  <span className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-65">
                    Digital Itinerary
                  </span>
                  <div className="flex gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-white/20" />
                    <div className="w-2 h-2 rounded-full bg-brand-terracotta" />
                    <div className="w-2 h-2 rounded-full bg-white/20" />
                  </div>
                </div>
                <h4 className="text-2xl sm:text-3xl font-serif italic leading-tight group-hover:translate-x-1 transition-transform duration-300">
                  {heroRoute.title}
                </h4>
              </div>

              <div className="flex justify-between items-end border-t border-white/10 pt-6">
                <div className="flex gap-6 text-left">
                  <div>
                    <span className="block text-[9px] uppercase tracking-wider opacity-60 mb-0.5">Distance</span>
                    <span className="text-xs font-bold font-mono">{heroRoute.distanceKm} km</span>
                  </div>
                  <div>
                    <span className="block text-[9px] uppercase tracking-wider opacity-60 mb-0.5">Difficulty</span>
                    <span className="text-xs font-bold font-sans">{heroRoute.difficulty}</span>
                  </div>
                </div>
                <button className="text-[11px] font-bold uppercase tracking-widest border-b border-white pb-1 group-hover:text-brand-terracotta group-hover:border-brand-terracotta transition-colors">
                  Get Route — {formatPrice(heroRoute.priceNad)}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. VALUE PROPOSITION STRIP */}
      <section id="value-proposition" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-brand-charcoal/10 bg-white/40">
          <div className="p-8 sm:p-10 flex flex-col items-start space-y-4 border-b md:border-b-0 md:border-r border-brand-charcoal/10">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-terracotta font-mono">01</span>
            <h3 className="font-serif font-bold text-brand-charcoal text-lg">Expert Self-Drive Knowledge</h3>
            <p className="text-brand-charcoal/60 text-xs sm:text-sm leading-relaxed">
              Durable offline GPX files, day-by-day itineraries, and reliable gravel road logs crafted by overland veterans from Opuwo.
            </p>
          </div>

          <div className="p-8 sm:p-10 flex flex-col items-start space-y-4 border-b md:border-b-0 md:border-r border-brand-charcoal/10">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-terracotta font-mono">02</span>
            <h3 className="font-serif font-bold text-brand-charcoal text-lg">Local & Respectful</h3>
            <p className="text-brand-charcoal/60 text-xs sm:text-sm leading-relaxed">
              Every village tour is facilitated by accredited English-speaking Himba guides, presenting proper gifts of respect to headmen and following strict local custom rules.
            </p>
          </div>

          <div className="p-8 sm:p-10 flex flex-col items-start space-y-4">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-terracotta font-mono">03</span>
            <h3 className="font-serif font-bold text-brand-charcoal text-lg">Tourism Stewardship</h3>
            <p className="text-brand-charcoal/60 text-xs sm:text-sm leading-relaxed">
              Over 60% of booking fees directly fund local conservancies, clean drinking water wells, and community school supplies.
            </p>
          </div>
        </div>
      </section>

      {/* 3. FEATURED EXPERIENCES */}
      <section id="featured-experiences" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex items-end justify-between border-b border-brand-charcoal/10 pb-6">
          <div className="space-y-2">
            <span className="text-brand-terracotta font-sans font-bold text-[10px] uppercase tracking-[0.3em] block">
              Local Encounters
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-light text-brand-charcoal leading-none">
              Authentic <span className="italic font-normal">Cultural Experiences</span>
            </h2>
          </div>
          <button
            onClick={() => setTab("experiences")}
            className="text-brand-charcoal hover:text-brand-terracotta text-xs font-bold uppercase tracking-[0.2em] flex items-center space-x-1 transition-colors group shrink-0"
          >
            <span>View Catalog</span>
            <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Custom Editorial Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {experiences.slice(0, 2).map((exp) => (
            <div
              key={exp.id}
              className="group border border-brand-charcoal/10 bg-white/40 hover:border-brand-charcoal/20 transition-all flex flex-col sm:flex-row h-full"
            >
              {/* Image with brand categories */}
              <div className="relative sm:w-2/5 h-56 sm:h-auto overflow-hidden shrink-0">
                <img
                  src={exp.image}
                  alt={exp.title}
                  className="w-full h-full object-cover group-hover:scale-102 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute top-4 left-4 bg-brand-charcoal text-white text-[9px] font-bold uppercase tracking-widest px-2.5 py-1.5">
                  {exp.category}
                </span>
              </div>

              {/* Contents */}
              <div className="p-8 flex flex-col justify-between flex-1 space-y-6">
                <div className="space-y-3">
                  <div className="flex items-center space-x-1">
                    <div className="flex text-brand-terracotta">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                    <span className="text-[10px] text-brand-charcoal/40 font-bold uppercase tracking-wider ml-1">
                      ({exp.reviewsCount} reviews)
                    </span>
                  </div>
                  
                  <h3 className="font-serif text-xl font-bold text-brand-charcoal group-hover:text-brand-terracotta transition-colors line-clamp-2">
                    {exp.title}
                  </h3>
                  
                  <p className="text-xs text-brand-charcoal/60 leading-relaxed line-clamp-3">
                    {exp.shortDescription}
                  </p>
                </div>

                <div className="border-t border-brand-charcoal/10 pt-4 flex items-center justify-between">
                  <div>
                    <span className="block text-[9px] text-brand-charcoal/40 uppercase tracking-widest mb-0.5">Starting from</span>
                    <span className="font-mono text-base font-bold text-brand-terracotta">{formatPrice(exp.priceNad)}</span>
                  </div>
                  <button
                    onClick={() => handleViewDetails("detail-experience", exp.id)}
                    className="px-6 py-3.5 bg-brand-charcoal hover:bg-brand-terracotta text-white text-[10px] font-bold uppercase tracking-widest transition-colors cursor-pointer"
                  >
                    View Experience
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. FEATURED SELF-DRIVE ROUTES */}
      <section id="featured-routes" className="border-y border-brand-charcoal/10 bg-brand-cream/15 py-20 px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="flex items-end justify-between border-b border-brand-charcoal/10 pb-6">
            <div className="space-y-2">
              <span className="text-brand-terracotta font-sans font-bold text-[10px] uppercase tracking-[0.3em] block">
                Overland Guides
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-light text-brand-charcoal leading-none">
                Top Self-Drive <span className="italic font-normal">Routes in Kunene</span>
              </h2>
            </div>
            <button
              onClick={() => setTab("routes")}
              className="text-brand-charcoal hover:text-brand-terracotta text-xs font-bold uppercase tracking-[0.2em] flex items-center space-x-1 transition-colors group shrink-0"
            >
              <span>View All Tracks</span>
              <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Routes Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {selfDriveRoutes.slice(0, 2).map((route) => (
              <div
                key={route.id}
                className="group bg-white border border-brand-charcoal/10 hover:border-brand-charcoal/20 transition-all flex flex-col h-full"
              >
                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={route.image}
                    alt={route.title}
                    className="w-full h-full object-cover group-hover:scale-102 transition-all duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute top-4 left-4 bg-brand-charcoal text-white text-[9px] font-bold uppercase tracking-widest px-2.5 py-1.5">
                    {route.difficulty}
                  </span>
                </div>

                {/* Info block */}
                <div className="p-8 flex flex-col justify-between flex-1 space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center space-x-4 text-[10px] font-bold uppercase tracking-widest text-brand-charcoal/50 font-sans">
                      <span className="flex items-center space-x-1.5">
                        <Compass className="w-3.5 h-3.5 text-brand-terracotta" />
                        <span>{route.distanceKm} km</span>
                      </span>
                      <span>&bull;</span>
                      <span className="flex items-center space-x-1.5">
                        <Calendar className="w-3.5 h-3.5 text-brand-terracotta" />
                        <span>{route.durationDays} Days</span>
                      </span>
                    </div>

                    <h3 className="font-serif text-2xl font-bold text-brand-charcoal group-hover:text-brand-terracotta transition-colors leading-tight">
                      {route.title}
                    </h3>
                    
                    <p className="text-xs text-brand-charcoal/60 leading-relaxed line-clamp-3">
                      {route.shortDescription}
                    </p>
                  </div>

                  <div className="border-t border-brand-charcoal/10 pt-6 flex items-center justify-between">
                    <div>
                      <span className="block text-[9px] text-brand-charcoal/40 uppercase tracking-widest mb-0.5">Digital Pack Price</span>
                      <span className="font-mono text-base font-bold text-brand-terracotta">{formatPrice(route.priceNad)}</span>
                    </div>
                    <button
                      onClick={() => handleViewDetails("detail-route", route.id)}
                      className="px-6 py-3.5 bg-brand-charcoal hover:bg-brand-terracotta text-white text-[10px] font-bold uppercase tracking-widest transition-colors cursor-pointer"
                    >
                      View Digital Pack
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4.5 LOCAL TIPS & INSIGHTS BLOG SECTION */}
      <section id="homepage-blog" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex items-end justify-between border-b border-brand-charcoal/10 pb-6">
          <div className="space-y-2">
            <span className="text-brand-terracotta font-sans font-bold text-[10px] uppercase tracking-[0.3em] block">
              Kunene Basecamp Knowledge
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-light text-brand-charcoal leading-none">
              Local Tips & <span className="italic font-normal">Kunene Insights</span>
            </h2>
          </div>
          <button
            onClick={() => setTab("blog")}
            className="text-brand-charcoal hover:text-brand-terracotta text-xs font-bold uppercase tracking-[0.2em] flex items-center space-x-1 transition-colors group shrink-0"
          >
            <span>Read All Insights</span>
            <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogPosts.slice(0, 3).map((post) => (
            <div
              key={post.id}
              onClick={() => setTab("blog")}
              className="group bg-white border border-brand-charcoal/10 hover:border-brand-terracotta transition-all duration-300 flex flex-col justify-between cursor-pointer"
            >
              <div>
                <div className="h-44 overflow-hidden relative border-b border-brand-charcoal/10">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute top-3 left-3 px-2 py-0.5 text-[9px] font-bold uppercase tracking-widest text-brand-terracotta bg-white border border-brand-charcoal/10">
                    {post.category}
                  </span>
                </div>
                <div className="p-6 space-y-3">
                  <div className="flex items-center space-x-2 text-[9px] text-brand-charcoal/40 font-bold uppercase tracking-wider">
                    <span>{post.publishDate}</span>
                    <span>&bull;</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="font-serif font-bold text-brand-charcoal text-base group-hover:text-brand-terracotta transition-colors line-clamp-2 leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-brand-charcoal/60 text-xs font-sans line-clamp-3 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
              </div>
              <div className="p-6 pt-0 flex items-center text-[10px] font-bold uppercase tracking-wider text-brand-terracotta group-hover:text-brand-charcoal transition-colors">
                <span>Read Full Insight</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1.5 transform group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4.6 KUNENE TRADITIONAL MARKETPLACE TEASER */}
      <section id="marketplace-teaser" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex items-end justify-between border-b border-brand-charcoal/10 pb-6">
          <div className="space-y-2">
            <span className="text-brand-terracotta font-sans font-bold text-[10px] uppercase tracking-[0.3em] block">
              Ethical Commerce
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-light text-brand-charcoal leading-none">
              Traditional Crafts <span className="italic font-normal">&amp; Himba Artistry</span>
            </h2>
          </div>
          <button
            onClick={() => setTab("shop")}
            className="text-brand-charcoal hover:text-brand-terracotta text-xs font-bold uppercase tracking-[0.2em] flex items-center space-x-1 transition-colors group shrink-0"
          >
            <span>Visit Online Store</span>
            <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-7 bg-brand-cream/40 border border-brand-charcoal/10 p-8 sm:p-10 flex flex-col justify-between space-y-8">
            <div className="space-y-4">
              <span className="text-[10px] bg-brand-terracotta/15 text-brand-terracotta font-bold uppercase tracking-widest px-2.5 py-1 rounded-sm self-start inline-block">
                Artisanal Highlight
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-brand-charcoal leading-tight">
                Authentic Otjize Paste &amp; Hand-Woven Jewellery
              </h3>
              <p className="text-brand-charcoal/70 text-xs sm:text-sm leading-relaxed font-sans">
                Each product is sourced directly from Himba families and cooperatives at our Opuwo Craft Cooperative headquarters. By buying digital self-drive maps and physical products, you contribute directly to local micro-entrepreneurs.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="space-y-1">
                  <h4 className="font-bold text-xs text-brand-charcoal">&bull; Pure Otjize Paste</h4>
                  <p className="text-[11px] text-brand-charcoal/50 font-sans">Hand-blended red ochre &amp; fat.</p>
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold text-xs text-brand-charcoal">&bull; Traditional Jewellery</h4>
                  <p className="text-[11px] text-brand-charcoal/50 font-sans">Omba shells, metal beads, leather cuffs.</p>
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold text-xs text-brand-charcoal">&bull; Hand-woven Basketry</h4>
                  <p className="text-[11px] text-brand-charcoal/50 font-sans">Palm leaf weaving for home decor.</p>
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold text-xs text-brand-charcoal">&bull; Branded Overland Apparel</h4>
                  <p className="text-[11px] text-brand-charcoal/50 font-sans">High-grade screen-printed T-shirts.</p>
                </div>
              </div>
            </div>
            <button
              onClick={() => setTab("shop")}
              className="px-8 py-3.5 bg-brand-charcoal hover:bg-brand-terracotta text-white text-[10px] font-bold uppercase tracking-widest transition-colors self-start cursor-pointer"
            >
              Shop Authentic Crafts
            </button>
          </div>

          <div className="md:col-span-5 relative h-80 md:h-auto min-h-[300px] overflow-hidden group border border-brand-charcoal/10">
            <img 
              src="https://images.unsplash.com/photo-1605721911519-3dfeb3be25e7?auto=format&fit=crop&w=800&q=80" 
              alt="Himba jewelry and crafts" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-102"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-stone-900/10 group-hover:bg-stone-900/20 transition-all" />
            <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md p-5 border border-brand-charcoal/10 text-stone-900">
              <span className="text-[9px] font-bold uppercase tracking-wider text-brand-terracotta">Opuwo Cooperative</span>
              <h4 className="font-serif font-bold text-sm mt-0.5">Direct Economic Empowerment</h4>
              <p className="text-[10px] text-stone-600 font-sans mt-1">100% of physical store profits are paid out directly to the specific craft weavers and jewellery makers.</p>
            </div>
          </div>
        </div>

        {/* Featured Products Grid */}
        <div className="space-y-6 pt-10 border-t border-brand-charcoal/10">
          <div className="flex items-end justify-between">
            <div className="space-y-1">
              <span className="text-brand-terracotta font-sans font-bold text-[9px] uppercase tracking-widest block">
                Direct community fund
              </span>
              <h3 className="font-serif text-2xl font-bold text-brand-charcoal">
                Featured Opuwo Co-Op Products
              </h3>
            </div>
            <button
              onClick={() => setTab("shop")}
              className="text-brand-terracotta hover:text-brand-charcoal text-xs font-bold uppercase tracking-[0.2em] flex items-center space-x-1 transition-colors group"
            >
              <span>Browse All Products</span>
              <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.filter((p: Product) => ["prod-1", "prod-4", "prod-8", "prod-11"].includes(p.id)).map((p) => (
              <div
                key={p.id}
                onClick={() => handleViewDetails("shop", p.id)}
                className="group cursor-pointer bg-white border border-brand-charcoal/10 hover:border-brand-terracotta transition-all flex flex-col justify-between p-4 h-full"
              >
                <div className="space-y-3">
                  {/* Image */}
                  <div className="aspect-square w-full overflow-hidden bg-brand-cream/5 border border-brand-charcoal/5 relative">
                    <img
                      src={p.image}
                      alt={p.title}
                      className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                    {p.compareAtPriceNad && (
                      <span className="absolute top-2.5 left-2.5 bg-brand-terracotta text-white text-[8px] font-bold uppercase tracking-widest px-2 py-0.5">
                        Sale
                      </span>
                    )}
                    {p.tags.includes("Best seller") && (
                      <span className="absolute top-2.5 right-2.5 bg-brand-charcoal text-white text-[8px] font-bold uppercase tracking-widest px-2 py-0.5">
                        Best Seller
                      </span>
                    )}
                  </div>

                  {/* Info */}
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[8px] uppercase tracking-wider font-bold">
                      <span className="text-brand-terracotta">{p.category}</span>
                      <span className="flex items-center text-brand-charcoal/45">
                        <Star className="w-2.5 h-2.5 fill-current text-amber-500 mr-0.5 shrink-0" />
                        <span>{p.rating}</span>
                      </span>
                    </div>
                    
                    <h4 className="font-serif font-bold text-brand-charcoal text-sm group-hover:text-brand-terracotta transition-colors leading-tight line-clamp-1">
                      {p.title}
                    </h4>
                    <p className="text-[10px] text-brand-charcoal/60 leading-normal line-clamp-2">
                      {p.shortDescription}
                    </p>
                  </div>
                </div>

                {/* Price & Action */}
                <div className="border-t border-brand-charcoal/10 pt-3 mt-4 flex items-center justify-between">
                  <div>
                    <span className="block text-[8px] text-brand-charcoal/40 uppercase tracking-wider">Price</span>
                    <div className="flex items-baseline space-x-1">
                      <span className="font-mono text-xs font-bold text-brand-terracotta">{formatPrice(p.priceNad)}</span>
                      {p.compareAtPriceNad && (
                        <span className="font-mono text-[9px] text-brand-charcoal/30 line-through">{formatPrice(p.compareAtPriceNad)}</span>
                      )}
                    </div>
                  </div>
                  <span className="text-[9px] font-bold uppercase tracking-wider text-brand-charcoal group-hover:text-brand-terracotta flex items-center space-x-1 transition-colors">
                    <span>View Product</span>
                    <ArrowRight className="w-3 h-3 transform group-hover:translate-x-1 transition-transform text-brand-terracotta" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. REVIEWS / SOCIAL PROOF */}
      <section id="trust-social-proof" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-3">
          <span className="text-brand-terracotta font-sans font-bold text-[10px] uppercase tracking-[0.3em] block">
            Reviews
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-light text-brand-charcoal">
            Travelers Trust <span className="italic font-normal">Kunene Trails</span>
          </h2>
          <div className="w-12 h-[1px] bg-brand-terracotta mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-brand-charcoal/10 bg-white/40">
          {[
            {
              name: "Sabine & Dieter Schmidt",
              country: "Munich, Germany",
              quote: "The Ultimate Loop itinerary is perfect. Having the high-precision GPX file was an absolute lifesaver on the rugged border tracks. Highly recommended!",
              type: "Self-Drive Overlanders",
            },
            {
              name: "Amara Ndjali",
              country: "Paris, France",
              quote: "Visiting the Himba community with a certified Opuwo local guide felt incredibly respectful. We had amazing conversations and presented proper gifts.",
              type: "Cultural Experience",
            },
            {
              name: "Mark Vandermeer",
              country: "Utrecht, Netherlands",
              quote: "Responsible community tourism. You know that more than half of the fee stays inside the conservancy, helping fund the school and solar wells.",
              type: "Custom Group Tour",
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="p-8 sm:p-10 flex flex-col justify-between space-y-8 border-b md:border-b-0 md:border-r last:border-r-0 border-brand-charcoal/10"
            >
              <div className="space-y-4">
                <div className="flex text-brand-terracotta">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
                <p className="text-brand-charcoal/70 italic text-xs leading-relaxed font-sans">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="flex items-center space-x-3.5 pt-4 border-t border-brand-charcoal/5">
                <div className="w-8 h-8 rounded-full bg-brand-charcoal/5 flex items-center justify-center font-serif font-bold text-brand-terracotta text-xs shrink-0">
                  {item.name[0]}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-brand-charcoal leading-none">{item.name}</h4>
                  <span className="text-[9px] text-brand-charcoal/40 font-bold uppercase tracking-wider mt-1 block">
                    {item.country} &bull; {item.type}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. LEAD MAGNET / NEWSLETTER */}
      <section id="lead-magnet" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative border border-brand-charcoal/10 bg-brand-forest text-white py-16 px-6 sm:px-16 text-center space-y-6 overflow-hidden">
          <div className="absolute inset-0 z-0 opacity-10 bg-cover bg-center" style={{ backgroundImage: `url(${IMAGES.heroSunset})` }} />
          
          <div className="relative z-10 max-w-2xl mx-auto space-y-5">
            <span className="inline-flex items-center space-x-2 bg-white/10 border border-white/20 text-white px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.25em] mx-auto">
              <Sparkles className="w-3 h-3 text-brand-terracotta" />
              <span>Free Digital Resource</span>
            </span>
            
            <h2 className="font-serif text-3xl sm:text-5xl font-light italic">
              Free Kunene <span className="not-italic font-bold">Self-Drive Guide</span>
            </h2>
            
            <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-sans max-w-lg mx-auto">
              Get our curated 10-page PDF guide containing 3 entry-level routes, dry-season safety checklists, satellite phone rental coords, and Himba cultural etiquette tips. Delivered instantly.
            </p>

            {leadSubmitted ? (
              <div className="bg-white/10 backdrop-blur-md border border-white/20 p-5 max-w-md mx-auto flex items-start space-x-3 text-left">
                <Check className="w-5 h-5 text-brand-terracotta shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-serif font-bold text-white text-sm">Starter Guide Dispatched!</h4>
                  <p className="text-white/70 text-xs mt-1 leading-relaxed">
                    Please check your email inbox for the download link, maps, and offline GPS logs.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleLeadSubmit} className="flex flex-col sm:flex-row items-center justify-center gap-2 pt-4 max-w-md mx-auto">
                <input
                  type="email"
                  required
                  placeholder="Enter your email address"
                  value={leadEmail}
                  onChange={(e) => setLeadEmail(e.target.value)}
                  className="w-full bg-white/10 border border-white/20 focus:border-white/50 focus:bg-white/20 py-3.5 px-4 text-xs focus:outline-hidden placeholder:text-white/40 text-white rounded-none"
                />
                <button
                  type="submit"
                  className="w-full sm:w-auto shrink-0 bg-white text-brand-charcoal hover:bg-brand-terracotta hover:text-white font-bold px-8 py-3.5 text-xs uppercase tracking-widest transition-colors cursor-pointer rounded-none"
                >
                  Join
                </button>
              </form>
            )}
            
            <p className="text-[9px] uppercase tracking-wider text-white/45">
              We respect your privacy. No spam. Unsubscribe at any time.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
