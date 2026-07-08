/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { ShoppingCart, Menu, X, Compass, Globe, MessageSquare } from "lucide-react";
import CurrencySelector from "./CurrencySelector";

interface HeaderProps {
  currentTab: string;
  setTab: (tab: string, data?: any) => void;
  cartCount: number;
  openCart: () => void;
}

export default function Header({ currentTab, setTab, cartCount, openCart }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [language, setLanguage] = useState<"EN" | "DE">("EN");

  const menuItems = [
    { label: "Home", tab: "home" },
    { label: "Experiences", tab: "experiences" },
    { label: "Self-Drive Routes", tab: "routes" },
    { label: "Places to Stay", tab: "stays" },
    { label: "Shop", tab: "shop" },
    { label: "Insights", tab: "blog" },
    { label: "Plan Your Trip", tab: "trip-planner" },
    { label: "Partnerships", tab: "partnerships" },
    { label: "About", tab: "about" },
    { label: "Contact", tab: "contact" },
  ];

  const handleNavClick = (tab: string) => {
    setTab(tab);
    setMobileMenuOpen(false);
  };

  return (
    <header id="main-header" className="sticky top-0 z-40 bg-brand-cream/70 backdrop-blur-md border-b border-brand-charcoal/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div 
            id="brand-logo"
            className="flex items-center space-x-3 cursor-pointer group"
            onClick={() => handleNavClick("home")}
          >
            <div className="w-4 h-4 bg-brand-terracotta rounded-full shrink-0 transition-transform group-hover:scale-125" />
            <div>
              <span className="block text-2xl font-bold tracking-tighter uppercase text-brand-charcoal font-sans leading-none">
                Kunene Trails
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav id="desktop-nav" className="hidden lg:flex items-center space-x-6">
            {menuItems.map((item) => {
              const isActive = currentTab === item.tab || (item.tab !== "home" && currentTab.startsWith(item.tab));
              return (
                <button
                  key={item.tab}
                  onClick={() => handleNavClick(item.tab)}
                  className={`py-2 text-[11px] font-bold uppercase tracking-[0.2em] transition-colors relative ${
                    isActive
                      ? "text-brand-terracotta"
                      : "text-brand-charcoal/50 hover:text-brand-charcoal"
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-brand-terracotta" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Side Controls */}
          <div id="header-controls" className="flex items-center space-x-3 sm:space-x-6">
            {/* Global Currency Dropdown */}
            <CurrencySelector className="hidden sm:inline-flex text-[10px]" />

            {/* Language Switcher */}
            <div className="relative group">
              <button className="flex items-center space-x-1 px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-widest text-brand-charcoal/50 hover:text-brand-terracotta transition-colors">
                <Globe className="w-3.5 h-3.5 text-brand-charcoal/40" />
                <span>{language}</span>
              </button>
              <div className="absolute right-0 top-full mt-1 hidden group-hover:block bg-brand-cream border border-brand-charcoal/10 rounded-sm shadow-md py-1 z-50 min-w-[70px]">
                <button 
                  onClick={() => setLanguage("EN")} 
                  className={`w-full text-left px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider hover:bg-brand-charcoal/5 hover:text-brand-terracotta transition-colors ${language === "EN" ? "font-bold text-brand-terracotta bg-brand-charcoal/5" : "text-brand-charcoal/60"}`}
                >
                  EN
                </button>
                <button 
                  onClick={() => setLanguage("DE")} 
                  className={`w-full text-left px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider hover:bg-brand-charcoal/5 hover:text-brand-terracotta transition-colors ${language === "DE" ? "font-bold text-brand-terracotta bg-brand-charcoal/5" : "text-brand-charcoal/60"}`}
                >
                  DE
                </button>
              </div>
            </div>

            {/* Shopping Cart Trigger */}
            <button
              id="header-cart-btn"
              onClick={openCart}
              className="relative p-2.5 text-brand-charcoal/60 hover:text-brand-terracotta transition-colors"
              aria-label="Open Shopping Cart"
            >
              <ShoppingCart className="w-5.5 h-5.5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-brand-terracotta text-white text-[9px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Primary CTA (Book Now) */}
            <button
              id="header-cta-btn"
              onClick={() => handleNavClick("experiences")}
              className="hidden sm:inline-flex items-center bg-brand-charcoal text-white px-8 py-3 text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-brand-terracotta transition-colors cursor-pointer"
            >
              Book Now
            </button>

            {/* Mobile Menu Button */}
            <button
              id="mobile-menu-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2.5 text-brand-charcoal/60 hover:text-brand-terracotta transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div id="mobile-navigation" className="lg:hidden border-t border-brand-charcoal/10 bg-brand-cream px-4 pt-2 pb-6 space-y-1 shadow-md absolute w-full left-0 z-30 animate-in fade-in duration-200">
          {menuItems.map((item) => {
            const isActive = currentTab === item.tab || (item.tab !== "home" && currentTab.startsWith(item.tab));
            return (
              <button
                key={item.tab}
                onClick={() => handleNavClick(item.tab)}
                className={`w-full text-left px-4 py-3 rounded-sm text-xs font-bold uppercase tracking-[0.15em] transition-colors flex items-center justify-between ${
                  isActive
                    ? "text-brand-terracotta bg-brand-charcoal/5"
                    : "text-brand-charcoal/70 hover:text-brand-charcoal hover:bg-brand-charcoal/5"
                }`}
              >
                <span>{item.label}</span>
                <Compass className={`w-4 h-4 text-brand-charcoal/30 transition-transform duration-300 ${isActive ? "rotate-45 text-brand-terracotta" : ""}`} />
              </button>
            );
          })}
          <div className="pt-4 px-4 flex flex-col space-y-4">
            <div className="flex items-center justify-between border-t border-brand-charcoal/10 pt-4">
              <span className="text-[10px] font-bold uppercase tracking-wider text-brand-charcoal/40">Display Currency</span>
              <CurrencySelector />
            </div>
            <button
              onClick={() => handleNavClick("experiences")}
              className="w-full py-3 bg-brand-charcoal hover:bg-brand-terracotta text-white font-bold text-center transition-colors text-xs uppercase tracking-[0.2em]"
            >
              Explore Experiences
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
