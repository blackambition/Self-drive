/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Mail, Phone, MapPin, Send, MessageSquare, Check, Sparkles, AlertCircle, RefreshCw } from "lucide-react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import CartDrawer from "./components/CartDrawer";
import AIChatBot from "./components/AIChatBot";
import HomeView from "./components/HomeView";
import ExperiencesView from "./components/ExperiencesView";
import RoutesView from "./components/RoutesView";
import StaysView from "./components/StaysView";
import PlanTripView from "./components/PlanTripView";
import AboutView from "./components/AboutView";
import PartnershipsView from "./components/PartnershipsView";
import CheckoutView from "./components/CheckoutView";
import DownloadsView from "./components/DownloadsView";
import BlogView from "./components/BlogView";
import ShopView from "./components/ShopView";
import { CartItem, Order, Experience, SelfDriveRoute, Product } from "./types";

export default function App() {
  // Navigation Routing States
  const [currentTab, setCurrentTab] = useState<string>("home");
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);

  // Cart & Order Local Storage Sync States
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem("kunene_trails_cart");
    return saved ? JSON.parse(saved) : [];
  });
  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem("kunene_trails_orders");
    return saved ? JSON.parse(saved) : [];
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAIChatOpen, setIsAIChatOpen] = useState(false);

  // Contact Page States
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactSubject, setContactSubject] = useState("General Query");
  const [contactMsg, setContactMsg] = useState("");
  const [contactSuccess, setContactSuccess] = useState(false);

  // Sync Cart to local storage
  useEffect(() => {
    localStorage.setItem("kunene_trails_cart", JSON.stringify(cart));
  }, [cart]);

  // Sync Orders to local storage
  useEffect(() => {
    localStorage.setItem("kunene_trails_orders", JSON.stringify(orders));
  }, [orders]);

  // Scroll to top on page navigation
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentTab, selectedItemId]);

  const handleSetTab = (tab: string, dataId: string | null = null) => {
    setSelectedItemId(dataId);
    setCurrentTab(tab);
    setIsCartOpen(false);
  };

  // Cart Item Handlers
  const handleAddExperienceToCart = (exp: Experience, date: string, guests: number) => {
    const cartId = `${exp.id}-${date}-${guests}`;
    setCart((prev) => {
      const existing = prev.find((item) => item.cartId === cartId);
      if (existing) {
        return prev.map((item) =>
          item.cartId === cartId ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          cartId,
          productId: exp.id,
          title: exp.title,
          image: exp.image,
          priceNad: exp.priceNad,
          quantity: 1,
          productType: "experience",
          slug: exp.slug,
          date,
          guests,
        },
      ];
    });
  };

  const handleAddRouteToCart = (route: SelfDriveRoute) => {
    const cartId = route.id;
    setCart((prev) => {
      const existing = prev.find((item) => item.cartId === cartId);
      if (existing) {
        // Digital downloads are buy-once, keep quantity at 1
        return prev;
      }
      return [
        ...prev,
        {
          cartId,
          productId: route.id,
          title: route.title,
          image: route.image,
          priceNad: route.priceNad,
          quantity: 1,
          productType: "route",
          slug: route.slug,
        },
      ];
    });
  };

  const handleAddProductToCart = (prod: Product, variant?: string, quantity: number = 1) => {
    const selectedVar = variant || null;
    const cartId = selectedVar ? `${prod.id}-${selectedVar}` : prod.id;
    setCart((prev) => {
      const existing = prev.find((item) => item.cartId === cartId);
      if (existing) {
        return prev.map((item) =>
          item.cartId === cartId ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [
        ...prev,
        {
          cartId,
          productId: prod.id,
          title: prod.title,
          image: prod.image,
          priceNad: prod.priceNad,
          quantity,
          productType: "product",
          slug: prod.slug,
          selectedVariant: selectedVar,
        },
      ];
    });
  };

  const handleRemoveCartItem = (cartId: string) => {
    setCart((prev) => prev.filter((item) => item.cartId !== cartId));
  };

  const handleUpdateCartQuantity = (cartId: string, qty: number) => {
    setCart((prev) =>
      prev.map((item) => (item.cartId === cartId ? { ...item, quantity: qty } : item))
    );
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleAddOrder = (newOrder: Order) => {
    setOrders((prev) => [newOrder, ...prev]);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (contactName && contactEmail && contactMsg) {
      setContactSuccess(true);
      setContactName("");
      setContactEmail("");
      setContactMsg("");
      setTimeout(() => {
        setContactSuccess(false);
      }, 5000);
    }
  };

  const cartItemsCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen bg-white text-stone-800 flex flex-col font-sans selection:bg-amber-600/20 selection:text-amber-900">
      {/* 1. Header Navigation */}
      <Header
        currentTab={currentTab}
        setTab={(tab) => handleSetTab(tab, null)}
        cartCount={cartItemsCount}
        openCart={() => setIsCartOpen(true)}
      />

      {/* 2. Main Body Content (State Routing) */}
      <main className="flex-grow">
        {/* Home page */}
        {currentTab === "home" && (
          <HomeView
            setTab={(tab) => handleSetTab(tab, null)}
            onSelectItem={(id) => setSelectedItemId(id)}
          />
        )}

        {/* Bookable Experiences */}
        {currentTab === "experiences" && (
          <ExperiencesView
            selectedId={selectedItemId}
            setSelectedId={setSelectedItemId}
            onAddToCart={handleAddExperienceToCart}
          />
        )}
        {currentTab === "detail-experience" && (
          <ExperiencesView
            selectedId={selectedItemId}
            setSelectedId={setSelectedItemId}
            onAddToCart={handleAddExperienceToCart}
          />
        )}

        {/* Self-Drive GPS Routes */}
        {currentTab === "routes" && (
          <RoutesView
            selectedId={selectedItemId}
            setSelectedId={setSelectedItemId}
            onAddRouteToCart={handleAddRouteToCart}
          />
        )}
        {currentTab === "detail-route" && (
          <RoutesView
            selectedId={selectedItemId}
            setSelectedId={setSelectedItemId}
            onAddRouteToCart={handleAddRouteToCart}
          />
        )}

        {/* Accommodations / Campsites */}
        {currentTab === "stays" && (
          <StaysView
            selectedId={selectedItemId}
            setSelectedId={setSelectedItemId}
            onSubmitEnquiry={(enquiry) => {
              console.log("Lodging Enquiry Recieved:", enquiry);
            }}
          />
        )}

        {/* Integrated Online Store */}
        {currentTab === "shop" && (
          <ShopView
            selectedId={selectedItemId}
            setSelectedId={setSelectedItemId}
            onAddToCart={handleAddProductToCart}
            openCart={() => setIsCartOpen(true)}
          />
        )}
        {currentTab === "detail-product" && (
          <ShopView
            selectedId={selectedItemId}
            setSelectedId={setSelectedItemId}
            onAddToCart={handleAddProductToCart}
            openCart={() => setIsCartOpen(true)}
          />
        )}

        {/* Plan Your Trip */}
        {currentTab === "trip-planner" && <PlanTripView />}

        {/* Local Tips & Insights Blog */}
        {currentTab === "blog" && (
          <BlogView setTab={handleSetTab} />
        )}

        {/* About Stewardship */}
        {currentTab === "about" && <AboutView />}

        {/* Partnerships & Sustainability */}
        {currentTab === "partnerships" && <PartnershipsView />}

        {/* Contact Us */}
        {currentTab === "contact" && (
          <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-10 animate-in fade-in duration-300">
            {/* Title */}
            <div className="space-y-2 max-w-2xl">
              <span className="text-amber-700 font-sans font-bold text-xs uppercase tracking-wider block">Get In Touch</span>
              <h1 className="font-serif text-2xl sm:text-4xl font-bold tracking-tight text-stone-900 leading-tight">
                Contact Our Opuwo base
              </h1>
              <p className="text-xs sm:text-sm text-stone-500">
                Need to custom design a 10-day 4x4 convoy caravan? Want to book traditional Himba community weavers for a filming project? Get in touch with our team directly.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-4">
              {/* Form panel */}
              <div className="md:col-span-2 bg-white border border-stone-200 rounded-2xl p-6 sm:p-8 space-y-5 shadow-xs">
                <h3 className="font-serif font-bold text-stone-900 text-base border-b border-stone-100 pb-2">Submit Message</h3>
                
                {contactSuccess ? (
                  <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-xs text-emerald-800 space-y-2 animate-in fade-in zoom-in-95">
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-emerald-600 flex items-center justify-center text-white shrink-0 font-bold">&radic;</span>
                      <h4 className="font-serif font-bold text-sm">Message Transmitted!</h4>
                    </div>
                    <p className="text-emerald-700 leading-relaxed text-[11px]">
                      Your request has been successfully delivered to our Opuwo headquarters. Co-founders Johannes or Uarije will response to your inquiry via email within 12 hours.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500">Your Name</label>
                        <input
                          type="text"
                          required
                          placeholder="John Doe"
                          value={contactName}
                          onChange={(e) => setContactName(e.target.value)}
                          className="w-full bg-stone-50 border border-stone-200 focus:border-amber-600 rounded-lg py-2.5 px-3.5 text-xs"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500">Email Address</label>
                        <input
                          type="email"
                          required
                          placeholder="john@example.com"
                          value={contactEmail}
                          onChange={(e) => setContactEmail(e.target.value)}
                          className="w-full bg-stone-50 border border-stone-200 focus:border-amber-600 rounded-lg py-2.5 px-3.5 text-xs"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500">Subject</label>
                      <select
                        value={contactSubject}
                        onChange={(e) => setContactSubject(e.target.value)}
                        className="w-full bg-stone-50 border border-stone-200 focus:border-amber-600 rounded-lg py-2.5 px-3 text-xs"
                      >
                        <option value="General Query">General Query & Help</option>
                        <option value="Custom Itinerary Design">Custom Itinerary Planning</option>
                        <option value="Volunteering & Donations">Donation & School Support Programs</option>
                        <option value="E-Commerce Help">GPX Download Assistance</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500">Your Message</label>
                      <textarea
                        rows={4}
                        required
                        placeholder="Detail your group size, 4x4 experience, or custom questions here..."
                        value={contactMsg}
                        onChange={(e) => setContactMsg(e.target.value)}
                        className="w-full bg-stone-50 border border-stone-200 focus:border-amber-600 rounded-lg py-2.5 px-3 text-xs focus:outline-hidden resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-3 px-4 rounded-lg flex items-center justify-center space-x-2 uppercase text-xs tracking-wider transition-colors shadow-xs cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Transmit Message</span>
                    </button>
                  </form>
                )}
              </div>

              {/* Side contact info cards */}
              <div className="space-y-5">
                <div className="bg-stone-50 border border-stone-100 p-5 rounded-2xl space-y-4">
                  <h4 className="font-serif font-bold text-stone-900 text-sm">Basecamp HQ Coordinates</h4>
                  <div className="space-y-3.5 text-xs text-stone-600">
                    <div className="flex items-start space-x-2.5">
                      <MapPin className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                      <span>Opuwo Craft Cooperative, Erf 102 Hospital Street, Opuwo, Kunene Region, Namibia</span>
                    </div>
                    <div className="flex items-start space-x-2.5">
                      <Phone className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                      <span>+264 65 273 045 <br /><span className="text-[10px] text-stone-400 font-semibold uppercase">(WhatsApp Live)</span></span>
                    </div>
                    <div className="flex items-start space-x-2.5">
                      <Mail className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                      <span>expeditions@kunenetrails.com.na</span>
                    </div>
                  </div>
                </div>

                <div className="border border-stone-200/60 p-5 rounded-2xl text-[11px] text-stone-400 space-y-2">
                  <h5 className="font-serif font-bold text-stone-900 text-xs">Opuwo Radio Schedule</h5>
                  <p className="leading-relaxed">
                    Our team is frequently on remote treks down the river gorge or passes. While email replies are processed daily, urgent 4x4 recovery alerts or convoy cancellations are monitored on satellite channels between 08:00 - 18:00 UTC+2.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* E-Commerce Checkout */}
        {currentTab === "checkout" && (
          <CheckoutView
            cartItems={cart}
            onClearCart={handleClearCart}
            onAddOrder={handleAddOrder}
            setTab={(tab) => handleSetTab(tab, null)}
          />
        )}

        {/* My Account Downloads */}
        {currentTab === "downloads" && (
          <DownloadsView
            orders={orders}
            setTab={(tab) => handleSetTab(tab, null)}
          />
        )}
      </main>

      {/* 3. Global Footer */}
      <Footer setTab={(tab) => handleSetTab(tab, null)} />

      {/* 4. Sliding Shopping Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onRemoveItem={handleRemoveCartItem}
        onUpdateQuantity={handleUpdateCartQuantity}
        onCheckout={() => handleSetTab("checkout", null)}
      />

      {/* 5. Interactive Floating AI Travel Assistant */}
      <AIChatBot
        isFloating={true}
        isOpenFloating={isAIChatOpen}
        onCloseFloating={() => setIsAIChatOpen(false)}
        onOpenFloating={() => setIsAIChatOpen(true)}
      />
    </div>
  );
}
