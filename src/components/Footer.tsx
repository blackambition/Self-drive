/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Compass, Mail, Phone, MapPin, Send, CheckCircle2, ShieldCheck } from "lucide-react";

interface FooterProps {
  setTab: (tab: string) => void;
}

export default function Footer({ setTab }: FooterProps) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer id="main-footer" className="bg-stone-900 text-stone-300 border-t border-stone-800">
      {/* Top Banner: Local Impact Pledge */}
      <div className="bg-amber-950/40 border-b border-stone-800/80 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <div className="flex items-center space-x-3 justify-center md:justify-start">
            <div className="p-2 bg-amber-600/10 rounded-full border border-amber-500/20 text-amber-500">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-serif font-bold text-amber-200">Our 100% Local Stewardship Pledge</h4>
              <p className="text-stone-400 text-xs mt-0.5 max-w-xl">
                We work directly with community conservancies and Himba cultural custodians in Opuwo, ensuring over 60% of all tour revenue stays in the Kunene Region.
              </p>
            </div>
          </div>
          <button 
            onClick={() => setTab("about")}
            className="text-xs font-semibold uppercase tracking-wider text-amber-500 hover:text-amber-400 border border-amber-500/30 hover:border-amber-400/50 px-4 py-2 rounded-md transition-colors"
          >
            Learn About Our Impact
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: About the Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-md bg-amber-600 flex items-center justify-center text-white font-serif font-bold text-lg">
                K
              </div>
              <span className="font-serif text-lg font-bold text-white tracking-tight">
                Kunene Trails
              </span>
            </div>
            <p className="text-stone-400 text-xs leading-relaxed">
              We are the premier digital gatekeeper for responsible, community-based tourism and self-drive exploration in Kaokoland, centered on our Opuwo headquarters.
            </p>
            <div className="space-y-2 text-xs pt-1">
              <div className="flex items-center space-x-2.5 text-stone-400">
                <MapPin className="w-3.5 h-3.5 text-amber-600" />
                <span>Opuwo Craft Cooperative Office, Opuwo, Namibia</span>
              </div>
              <div className="flex items-center space-x-2.5 text-stone-400">
                <Phone className="w-3.5 h-3.5 text-amber-600" />
                <span>+264 65 273 045 (WhatsApp Supported)</span>
              </div>
              <div className="flex items-center space-x-2.5 text-stone-400">
                <Mail className="w-3.5 h-3.5 text-amber-600" />
                <span>expeditions@kunenetrails.com.na</span>
              </div>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-5">Explore Kunene</h3>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button onClick={() => setTab("experiences")} className="hover:text-amber-500 transition-colors">
                  Cultural Experiences
                </button>
              </li>
              <li>
                <button onClick={() => setTab("shop")} className="hover:text-amber-500 transition-colors">
                  Integrated Online Shop
                </button>
              </li>
              <li>
                <button onClick={() => setTab("routes")} className="hover:text-amber-500 transition-colors">
                  Digital Self-Drive Routes
                </button>
              </li>
              <li>
                <button onClick={() => setTab("stays")} className="hover:text-amber-500 transition-colors">
                  Places to Stay
                </button>
              </li>
              <li>
                <button onClick={() => setTab("blog")} className="hover:text-amber-500 transition-colors">
                  Local Tips & Insights
                </button>
              </li>
              <li>
                <button onClick={() => setTab("trip-planner")} className="hover:text-amber-500 transition-colors">
                  Plan Your Trip & AI Assistant
                </button>
              </li>
              <li>
                <button onClick={() => setTab("about")} className="hover:text-amber-500 transition-colors">
                  About Our Stewardship
                </button>
              </li>
              <li>
                <button onClick={() => setTab("partnerships")} className="hover:text-amber-500 transition-colors">
                  Partnerships & Monetization
                </button>
              </li>
              <li>
                <button onClick={() => setTab("contact")} className="hover:text-amber-500 transition-colors">
                  Custom Group Planning
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Legal & Trust Badges */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-5">Responsible Travel</h3>
            <ul className="space-y-2.5 text-xs text-stone-400 mb-6">
              <li>
                <span className="hover:text-stone-300 transition-colors block cursor-pointer">
                  Himba Cultural Etiquette Charter
                </span>
              </li>
              <li>
                <span className="hover:text-stone-300 transition-colors block cursor-pointer">
                  Van Zyl's Pass Safety Code
                </span>
              </li>
              <li>
                <span className="hover:text-stone-300 transition-colors block cursor-pointer">
                  Cancellation & Refund Policy
                </span>
              </li>
              <li>
                <span className="hover:text-stone-300 transition-colors block cursor-pointer">
                  Terms & Conditions
                </span>
              </li>
            </ul>

            {/* Trust Badges */}
            <div className="border-t border-stone-800 pt-4">
              <div className="flex items-center space-x-2 text-xs text-stone-400 mb-2">
                <ShieldCheck className="w-4 h-4 text-amber-500" />
                <span className="font-semibold text-stone-300">Secure E-Commerce</span>
              </div>
              <div className="flex flex-wrap gap-2 opacity-70">
                <span className="text-[10px] bg-stone-800 text-stone-300 px-2 py-1 rounded">Visa</span>
                <span className="text-[10px] bg-stone-800 text-stone-300 px-2 py-1 rounded">Mastercard</span>
                <span className="text-[10px] bg-stone-800 text-stone-300 px-2 py-1 rounded">PayPal</span>
                <span className="text-[10px] bg-stone-800 text-stone-300 px-2 py-1 rounded">PayGate</span>
              </div>
            </div>
          </div>

          {/* Column 4: Newsletter */}
          <div className="space-y-4">
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider">Kunene Dispatch</h3>
            <p className="text-stone-400 text-xs leading-relaxed">
              Subscribe to get seasonal road updates, Himba community news, and dry-river trekking safety alerts.
            </p>

            {subscribed ? (
              <div className="bg-amber-950/30 border border-amber-600/30 rounded-lg p-3 flex items-start space-x-2.5">
                <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-stone-200 text-xs font-bold">Successfully Subscribed!</h4>
                  <p className="text-[10px] text-stone-400 mt-0.5">Your Kunene Starter Guide is on its way to your inbox.</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="relative">
                  <input
                    type="email"
                    required
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-stone-800 text-white border border-stone-700 focus:border-amber-600 rounded-md py-2.5 pl-3 pr-10 text-xs focus:outline-hidden placeholder:text-stone-500"
                  />
                  <button
                    type="submit"
                    className="absolute right-1.5 top-1/2 -translate-y-1/2 p-1 text-amber-500 hover:text-amber-400 transition-colors"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-[10px] text-stone-500">
                  Zero spam. Unsubscribe with a single click anytime.
                </p>
              </form>
            )}
          </div>
        </div>

        <div className="border-t border-stone-800 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <div>
            &copy; 2026 Kunene Trails. Handcrafted in Opuwo, Namibia.
          </div>
          <div className="flex space-x-4">
            <span className="hover:text-stone-300 cursor-pointer">Privacy Charter</span>
            <span>&bull;</span>
            <span className="hover:text-stone-300 cursor-pointer">Sitemap</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
