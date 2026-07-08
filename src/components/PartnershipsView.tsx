/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  Briefcase, 
  BookOpen, 
  Sparkles, 
  DollarSign, 
  Users, 
  MapPin, 
  Globe, 
  Check, 
  ChevronRight, 
  TrendingUp, 
  Gift, 
  Award, 
  FileText, 
  Percent, 
  Calendar,
  Lock,
  ArrowRight,
  ShieldAlert,
  Megaphone,
  Download
} from "lucide-react";
import { useCurrency } from "./CurrencyContext";
import CurrencySelector from "./CurrencySelector";

export default function PartnershipsView() {
  const { formatPrice, currency } = useCurrency();
  const [activeCategory, setActiveCategory] = useState<"all" | "travelers" | "b2b" | "impact" | "brands">("all");
  
  // Interactive Simulator States
  const [bookingAmount, setBookingAmount] = useState<number>(3000);
  const [listingMonths, setListingMonths] = useState<number>(6);

  // Core pricing values in NAD
  const PRICING = {
    selfDrivePackage: 250,
    customTripPlanning: 850,
    travellerMembershipMonthly: 95,
    travellerMembershipAnnual: 750,
    b2bListingMonthly: 120,
    b2bListingAnnual: 1100,
    optionalCommunityDonation: 150,
    gpxBundlePremium: 450,
  };

  const categories = [
    { id: "all", label: "All Monetization Models" },
    { id: "travelers", label: "For Travellers" },
    { id: "b2b", label: "For Lodges & Guides" },
    { id: "impact", label: "Impact & Grants" },
    { id: "brands", label: "For Brands & Advertisers" },
  ];

  const monetizationOptions = [
    // 1. Travelers / Core E-commerce
    {
      id: "commission",
      category: "b2b",
      title: "1.1. Experience Booking Commissions",
      badge: "Active",
      stage: "Early Stage",
      description: "Charge local Opuwo and Kunene guides/operators a 10–12% commission on each cultural and trekking booking confirmed through the platform. This aligns our success directly with the local ecosystem.",
      icon: Percent,
      highlight: "10% commission keeps local margins high while sustaining our service.",
      metric: "Avg. Booking: " + formatPrice(1800),
      actionText: "Register as Local Guide",
    },
    {
      id: "digital-routes",
      category: "travelers",
      title: "1.2. Premium GPX Self-Drive Routes",
      badge: "Active",
      stage: "Early Stage",
      description: "Direct sales of comprehensive digital self-drive itineraries containing verified GPX coordinate trails, offline campsite directories, and Himba cultural etiquette briefings.",
      icon: Download,
      highlight: "High profit margin with no physical inventory. Delivered instantly as a digital download.",
      metric: "Single Route: " + formatPrice(PRICING.selfDrivePackage) + " / Route Bundle: " + formatPrice(PRICING.gpxBundlePremium),
      actionText: "Browse Digital Routes",
    },
    {
      id: "stays-commission",
      category: "b2b",
      title: "1.3. Lodge & Campsite Commissions",
      badge: "Active",
      stage: "Early Stage",
      description: "A secure lead-generation or affiliate model where we earn 8–15% commission on bookings secured for remote community campsites and eco-lodges.",
      icon: MapPin,
      highlight: "Supports remote conservancy camp infrastructure directly from client nights.",
      metric: "Est. Booking: " + formatPrice(4500),
      actionText: "View Places to Stay",
    },
    {
      id: "custom-planning",
      category: "travelers",
      title: "1.4. Paid Custom Trip Design",
      badge: "Active",
      stage: "Early Stage",
      description: "A tailored itinerary consultation service for overland adventurers. Includes a WhatsApp call, 4x4 rig preparation check, and custom PDF roadmap with direct supplier linkages.",
      icon: Calendar,
      highlight: "Leverages local expertise to provide secure, custom Kaokoland expeditions.",
      metric: "Standard Rate: " + formatPrice(PRICING.customTripPlanning) + " / client",
      actionText: "Inquire Now",
    },
    // 2. Subscriptions
    {
      id: "membership-travelers",
      category: "travelers",
      title: "2.1. Overlander & Frequent Traveler Membership",
      badge: "Coming Soon",
      stage: "Mid Stage",
      description: "An annual or monthly digital pass giving overlanders unlimited access to detailed track updates, community alerts, emergency contacts, and discounts at partner lodges.",
      icon: Briefcase,
      highlight: "Creates sticky, recurring revenue while offering deep value to active explorers.",
      metric: formatPrice(PRICING.travellerMembershipMonthly) + "/mo or " + formatPrice(PRICING.travellerMembershipAnnual) + "/yr",
      actionText: "Join Waitlist",
    },
    {
      id: "b2b-subscription",
      category: "b2b",
      title: "2.2. Lodge & Operator B2B Subscriptions",
      badge: "Planning",
      stage: "Mid Stage",
      description: "A fixed monthly fee for premium partner listings, dashboard analytics on traffic patterns, and real-time availability sync tools.",
      icon: Users,
      highlight: "Removes individual booking commissions for high-volume local partners.",
      metric: formatPrice(PRICING.b2bListingMonthly) + "/mo or " + formatPrice(PRICING.b2bListingAnnual) + "/yr",
      actionText: "Partner Registration",
    },
    // 3. Advertising
    {
      id: "sponsored-partners",
      category: "brands",
      title: "3.1. Featured Listings & Sponsored Slots",
      badge: "Active",
      stage: "Early Stage",
      description: "Boost local operators to the top of search listings and homepage slots to drive exposure, perfect for newly launched lodges or community tours.",
      icon: Megaphone,
      highlight: "Fixed, transparent monthly advertising rates with guaranteed impressions.",
      metric: "Starting at " + formatPrice(300) + "/mo",
      actionText: "Advertise with Us",
    },
    {
      id: "sponsored-blog",
      category: "brands",
      title: "3.3. Sponsored Field Guides",
      badge: "Active",
      stage: "Mid Stage",
      description: "In-depth, respectful educational content sponsored by reputable travel brands (e.g., 4x4 vehicle rentals, camera gear, solar/overland equipment manufacturers).",
      icon: BookOpen,
      highlight: "Builds authority with authentic overland gear testing and ethical storytelling.",
      metric: "Project Fee: " + formatPrice(2500),
      actionText: "Contact PR Team",
    },
    // 4. Impact & Grants
    {
      id: "community-grants",
      category: "impact",
      title: "6.1. Development & Community Impact Funding",
      badge: "Active",
      stage: "Early Stage",
      description: "Securing non-dilutive development grants from national programs and international NGOs. Fits perfectly with the Opuwo local tourism empowerment goals.",
      icon: Award,
      highlight: "Fully aligned with community-based conservation and Himba language preservation.",
      metric: "Fund Targets: " + formatPrice(150000),
      actionText: "View Impact Reports",
    },
    {
      id: "checkout-donation",
      category: "impact",
      title: "6.2. Checkout Impact & Carbon Contributions",
      badge: "Active",
      stage: "Early Stage",
      description: "Allows travelers to append a voluntary community trust donation or regional carbon offset fee directly during their experience checkouts.",
      icon: Gift,
      highlight: "100% of these contributions are audited and distributed directly to Opuwo school & water funds.",
      metric: "Suggested: " + formatPrice(PRICING.optionalCommunityDonation),
      actionText: "Learn About Trust",
    }
  ];

  const filteredOptions = activeCategory === "all" 
    ? monetizationOptions 
    : monetizationOptions.filter(opt => opt.category === activeCategory);

  // Interactive Calculations
  const platformFee = Math.round(bookingAmount * 0.12);
  const operatorPayout = bookingAmount - platformFee;
  const b2bTotalSubscription = PRICING.b2bListingMonthly * listingMonths;
  const b2bSavedCommissions = Math.round(bookingAmount * 0.12) - b2bTotalSubscription;

  return (
    <div className="bg-brand-cream/20 min-h-screen py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-6xl mx-auto space-y-12">
        
        {/* Hub Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-brand-terracotta font-sans font-bold text-xs uppercase tracking-widest block">
            Platform Sustainability & Business Architecture
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-brand-charcoal leading-tight">
            Our Stewardship & Monetization Models
          </h1>
          <p className="text-xs sm:text-sm text-brand-charcoal/70 leading-relaxed">
            Kunene Trails is a hybrid e-commerce and stewardship platform. We combine commercial rigor with 
            community-driven tourism to fund localized conservation and safeguard indigenous heritage in Opuwo. 
            Below is our transparent framework of monetization options designed for long-term viability.
          </p>

          <div className="pt-2 flex items-center justify-center space-x-3">
            <span className="text-xs text-brand-charcoal/50 font-semibold">Simulate prices in:</span>
            <CurrencySelector showIcon={true} />
          </div>
        </div>

        {/* Phase Timeline Quick-View */}
        <div className="bg-white border border-brand-charcoal/10 p-6 sm:p-8 rounded-none shadow-xs grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2 border-b md:border-b-0 md:border-r border-brand-charcoal/10 pb-4 md:pb-0 md:pr-6">
            <span className="inline-block bg-amber-600/10 text-brand-terracotta text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-none">
              Phase 1 (0–12 Months)
            </span>
            <h3 className="font-serif font-bold text-brand-charcoal text-sm">Core E-Commerce & Custom Trips</h3>
            <p className="text-[11px] text-brand-charcoal/60 leading-relaxed">
              Establishing 10% experience commissions, GPX downloadable self-drive route sales, custom itinerary consulting, and community grants.
            </p>
          </div>
          <div className="space-y-2 border-b md:border-b-0 md:border-r border-brand-charcoal/10 pb-4 md:pb-0 md:pr-6">
            <span className="inline-block bg-brand-charcoal/10 text-brand-charcoal/60 text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-none">
              Phase 2 (12–36 Months)
            </span>
            <h3 className="font-serif font-bold text-brand-charcoal text-sm">Memberships & Partner B2B</h3>
            <p className="text-[11px] text-brand-charcoal/60 leading-relaxed">
              Deploying Overlander memberships, subscription options for lodge listings, sponsored brand content, and group expeditions.
            </p>
          </div>
          <div className="space-y-2">
            <span className="inline-block bg-brand-charcoal/15 text-brand-charcoal/70 text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-none">
              Phase 3 (3+ Years)
            </span>
            <h3 className="font-serif font-bold text-brand-charcoal text-sm">White-Label & Regional Licensing</h3>
            <p className="text-[11px] text-brand-charcoal/60 leading-relaxed">
              Licensing our secure digital trails software stack to adjacent Namibian regions (e.g. Kavango, Damaraland) and eco-agencies.
            </p>
          </div>
        </div>

        {/* Categories Tab Filter */}
        <div className="flex flex-wrap justify-center gap-2 border-b border-brand-charcoal/10 pb-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id as any)}
              className={`px-4 py-2 text-[10px] sm:text-xs font-bold uppercase tracking-wider transition-all border-b-2 ${
                activeCategory === cat.id
                  ? "border-brand-terracotta text-brand-terracotta bg-white/50"
                  : "border-transparent text-brand-charcoal/50 hover:text-brand-charcoal"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Dynamic Calculator Sandbox Panel */}
        <div className="bg-brand-charcoal text-white p-6 sm:p-8 rounded-none shadow-sm space-y-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between border-b border-white/10 pb-4 gap-4">
            <div>
              <h2 className="font-serif font-bold text-lg sm:text-xl text-amber-500 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-amber-500" />
                Partner Earnings & Subscription Simulator
              </h2>
              <p className="text-white/60 text-xs max-w-xl mt-1">
                Lodges, cultural guides, and camps can calculate whether commission payouts or a fixed subscription model yield the highest net profits.
              </p>
            </div>
            <div className="bg-white/15 px-3.5 py-1 text-[10px] font-bold uppercase tracking-widest text-amber-200">
              Active currency: {currency}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Input Controllers */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <label className="font-bold uppercase tracking-wider text-white/80">Simulated Total Booking Revenue</label>
                  <span className="font-mono text-amber-400 font-bold text-sm">{formatPrice(bookingAmount)}</span>
                </div>
                <input
                  type="range"
                  min={500}
                  max={25000}
                  step={500}
                  value={bookingAmount}
                  onChange={(e) => setBookingAmount(parseInt(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer h-1 bg-white/20 rounded-lg"
                />
                <div className="flex justify-between text-[10px] text-white/40 font-mono">
                  <span>{formatPrice(500)}</span>
                  <span>{formatPrice(12500)}</span>
                  <span>{formatPrice(25000)}</span>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <label className="font-bold uppercase tracking-wider text-white/80">Active Listing Subscription Duration</label>
                  <span className="font-mono text-amber-400 font-bold text-sm">{listingMonths} Months</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={12}
                  value={listingMonths}
                  onChange={(e) => setListingMonths(parseInt(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer h-1 bg-white/20 rounded-lg"
                />
                <div className="flex justify-between text-[10px] text-white/40 font-mono">
                  <span>1 Month</span>
                  <span>6 Months</span>
                  <span>12 Months</span>
                </div>
              </div>
            </div>

            {/* Simulated Outputs */}
            <div className="lg:col-span-5 bg-white/5 border border-white/10 p-5 space-y-4 rounded-sm">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-white/40 border-b border-white/10 pb-2">
                Simulation Results
              </span>

              <div className="space-y-3 text-xs">
                <div className="flex justify-between">
                  <span className="text-white/60">Core commission rate:</span>
                  <span className="font-mono font-bold">12% standard</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/60">Estimated Platform Fee (12%):</span>
                  <span className="font-mono font-bold text-amber-400">{formatPrice(platformFee)}</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-white/60">Net Operator Direct Payout:</span>
                  <span className="font-mono font-bold text-emerald-400">{formatPrice(operatorPayout)}</span>
                </div>

                <div className="flex justify-between pt-1">
                  <span className="text-white/60">B2B Fixed Subscription ({listingMonths} mo):</span>
                  <span className="font-mono font-bold">{formatPrice(b2bTotalSubscription)}</span>
                </div>
                <div className="flex justify-between items-center border-t border-white/10 pt-2 text-sm">
                  <span className="text-amber-300 font-bold">Net Subscription Savings:</span>
                  <span className={`font-mono font-bold ${b2bSavedCommissions > 0 ? "text-emerald-400" : "text-amber-500"}`}>
                    {b2bSavedCommissions > 0 ? "+" : ""}{formatPrice(b2bSavedCommissions)}
                  </span>
                </div>
              </div>

              <p className="text-[10px] text-white/40 leading-relaxed pt-2">
                *Fixed subscriptions are highly recommended for local guides or camps booking more than {formatPrice(1000)} per month.
              </p>
            </div>
          </div>
        </div>

        {/* Grid List of Monetization Options */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
          {filteredOptions.map((opt) => {
            const Icon = opt.icon;
            return (
              <div 
                key={opt.id} 
                className="bg-white border border-brand-charcoal/10 p-6 flex flex-col justify-between hover:shadow-md transition-shadow relative"
              >
                {/* Header info */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 ${
                      opt.badge === "Active" 
                        ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                        : opt.badge === "Coming Soon"
                        ? "bg-amber-50 text-amber-700 border border-amber-200"
                        : "bg-blue-50 text-blue-700 border border-blue-200"
                    }`}>
                      {opt.badge}
                    </span>
                    <span className="text-[10px] font-semibold text-brand-charcoal/40 uppercase">
                      {opt.stage}
                    </span>
                  </div>

                  <div className="flex items-start space-x-3.5 pt-1">
                    <div className="p-2 bg-brand-cream text-brand-terracotta rounded-none shrink-0 border border-brand-charcoal/5">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-serif font-bold text-brand-charcoal text-sm leading-tight">
                        {opt.title}
                      </h3>
                      <p className="text-[11px] text-brand-charcoal/40 uppercase tracking-wider mt-0.5">
                        {opt.category === "travelers" ? "Traveller Offering" : opt.category === "b2b" ? "Operator offering" : opt.category === "impact" ? "Impact Channel" : "Brand Placement"}
                      </p>
                    </div>
                  </div>

                  <p className="text-xs text-brand-charcoal/70 leading-relaxed pt-2">
                    {opt.description}
                  </p>

                  <div className="bg-brand-cream/40 p-3 rounded-none border border-brand-charcoal/5 space-y-1.5 text-xs">
                    <div className="flex items-baseline justify-between font-bold">
                      <span className="text-[10px] uppercase text-brand-charcoal/50">Price / Scale Metric:</span>
                      <span className="font-mono text-brand-terracotta text-xs tracking-wider">{opt.metric}</span>
                    </div>
                    <div className="text-[11px] text-brand-charcoal/60 leading-relaxed italic">
                      &bull; {opt.highlight}
                    </div>
                  </div>
                </div>

                {/* Card Footer Action */}
                <div className="border-t border-brand-charcoal/5 pt-4 mt-6 flex items-center justify-between">
                  <span className="text-[10px] text-brand-charcoal/40">Secured via Opuwo Head Office</span>
                  <button className="text-[10px] font-bold uppercase tracking-widest text-brand-terracotta hover:text-brand-charcoal transition-colors flex items-center gap-1">
                    {opt.actionText}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Detailed PDF / Downloads Section */}
        <div className="bg-amber-50 border border-brand-terracotta/20 p-6 sm:p-8 rounded-none flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <span className="text-brand-terracotta font-sans font-bold text-[10px] uppercase tracking-wider block">
              Operator Resources
            </span>
            <h2 className="font-serif font-bold text-lg sm:text-2xl text-brand-charcoal">
              Download the Kunene Tourism Business Kit
            </h2>
            <p className="text-xs text-brand-charcoal/70 leading-relaxed">
              Contains detailed legal templates, Himba community-based conservancy charters, commission distribution schedules, 
              and step-by-step guides for listing your Opuwo accommodations or Opuwo-based cultural excursions.
            </p>
          </div>
          <button className="bg-brand-terracotta text-white hover:bg-brand-charcoal px-6 py-3.5 text-[11px] font-bold uppercase tracking-widest transition-colors inline-flex items-center gap-2 shrink-0">
            <FileText className="w-4 h-4" />
            Download Operator PDF Pack
          </button>
        </div>

      </div>
    </div>
  );
}
