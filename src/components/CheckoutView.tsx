/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  Check, 
  ShieldCheck, 
  Mail, 
  ArrowRight, 
  Download, 
  CreditCard, 
  Lock, 
  ArrowLeft, 
  RefreshCw, 
  MapPin, 
  Truck, 
  Calendar, 
  Users,
  Compass
} from "lucide-react";
import { CartItem, Order } from "../types";
import { useCurrency } from "./CurrencyContext";
import CurrencySelector from "./CurrencySelector";

interface CheckoutViewProps {
  cartItems: CartItem[];
  onClearCart: () => void;
  onAddOrder: (order: Order) => void;
  setTab: (tab: string) => void;
}

export default function CheckoutView({
  cartItems,
  onClearCart,
  onAddOrder,
  setTab,
}: CheckoutViewProps) {
  const { formatPrice } = useCurrency();
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);

  // Core Form Fields
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [country, setCountry] = useState("Germany");
  const [notes, setNotes] = useState("");

  // Physical Shipping Fields (only activated if physical products are in cart)
  const hasPhysical = cartItems.some((item) => item.productType === "product");
  const [shippingRegion, setShippingRegion] = useState<"Local" | "Regional" | "International">("International");
  const [streetAddress, setStreetAddress] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [city, setCity] = useState("");

  // Payment Fields
  const [cardName, setCardName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");

  const [isProcessing, setIsProcessing] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);
  const [downloadNotice, setDownloadNotice] = useState<string | null>(null);

  // Shipping cost calculation
  const getShippingCost = () => {
    if (!hasPhysical) return 0;
    if (shippingRegion === "Local") return 80;
    if (shippingRegion === "Regional") return 180;
    return 340;
  };

  const cartSubtotal = cartItems.reduce((acc, item) => acc + item.priceNad * item.quantity, 0);
  const shippingCost = getShippingCost();
  const grandTotalNad = cartSubtotal + shippingCost;

  const handleStep1Submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && email.trim() && whatsapp.trim()) {
      if (hasPhysical && (!streetAddress.trim() || !city.trim() || !postalCode.trim())) {
        return; // Shipping required
      }
      setStep(2);
    }
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    // Simulate payment authorization delay
    setTimeout(() => {
      setIsProcessing(false);
      const orderNum = `KT-2026-${Math.floor(100000 + Math.random() * 900000)}`;
      
      const newOrder: Order = {
        orderId: orderNum,
        customerName: name,
        customerEmail: email,
        customerWhatsapp: whatsapp,
        customerCountry: country,
        items: [...cartItems],
        totalPriceNad: grandTotalNad,
        purchaseDate: new Date().toLocaleDateString(),
        paymentStatus: "Paid",
      };

      onAddOrder(newOrder);
      setConfirmedOrder(newOrder);
      onClearCart(); // Reset cart state
      setStep(4); // Success screen
    }, 2000);
  };

  const triggerDownload = (fileName: string) => {
    setDownloadNotice(`Preparing digital download for: ${fileName}`);
    setTimeout(() => {
      setDownloadNotice(null);
    }, 4000);
  };

  if (cartItems.length === 0 && step !== 4) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center space-y-6 animate-in fade-in duration-300">
        <h2 className="font-serif text-3xl font-light text-brand-charcoal">Checkout is empty</h2>
        <p className="text-brand-charcoal/60 text-xs sm:text-sm font-sans">Please add some cultural experiences, self-drive routes, or shop items to your cart before proceeding.</p>
        <button
          onClick={() => setTab("experiences")}
          className="px-6 py-3.5 bg-brand-charcoal hover:bg-brand-terracotta text-white font-bold text-[10px] uppercase tracking-widest transition-colors cursor-pointer rounded-none"
        >
          Explore Catalog
        </button>
      </div>
    );
  }

  return (
    <div id="checkout-funnel" className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-8 animate-in fade-in duration-300">
      
      {/* Funnel Progress Tracker */}
      {step < 4 && (
        <div className="flex items-center justify-between border-b border-brand-charcoal/10 pb-5">
          {[
            { num: 1, label: "Client & Shipping" },
            { num: 2, label: "Review Booking" },
            { num: 3, label: "Secure Payment" },
          ].map((s) => (
            <div key={s.num} className="flex items-center space-x-2">
              <div
                className={`w-7 h-7 font-serif text-[11px] font-bold flex items-center justify-center border transition-colors ${
                  step === s.num
                    ? "bg-brand-charcoal border-brand-charcoal text-white"
                    : step > s.num
                    ? "bg-brand-terracotta border-brand-terracotta text-white"
                    : "border-brand-charcoal/20 text-brand-charcoal/40 bg-white"
                }`}
              >
                {step > s.num ? <Check className="w-3.5 h-3.5" /> : s.num}
              </div>
              <span className={`text-[10px] font-bold uppercase tracking-wider ${step === s.num ? "text-brand-charcoal" : "text-brand-charcoal/40"}`}>
                {s.label}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Step 1: Customer Details + Shipping Address */}
      {step === 1 && (
        <form onSubmit={handleStep1Submit} className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-8 bg-white border border-brand-charcoal/10 p-6 sm:p-8 space-y-6">
            <h2 className="font-serif text-lg font-bold text-brand-charcoal border-b border-brand-charcoal/10 pb-3">
              1. Customer Information
            </h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-[9px] font-bold uppercase tracking-widest text-brand-charcoal/50">Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-brand-cream/35 border border-brand-charcoal/10 focus:border-brand-terracotta focus:outline-hidden py-2.5 px-3 text-xs rounded-none font-sans"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-[9px] font-bold uppercase tracking-widest text-brand-charcoal/50">Email Address (For Vouchers/Downloads)</label>
                <input
                  type="email"
                  required
                  placeholder="john@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-brand-cream/35 border border-brand-charcoal/10 focus:border-brand-terracotta focus:outline-hidden py-2.5 px-3 text-xs rounded-none font-sans"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-[9px] font-bold uppercase tracking-widest text-brand-charcoal/50">WhatsApp Number</label>
                <input
                  type="tel"
                  required
                  placeholder="+49 171 1234567"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  className="w-full bg-brand-cream/35 border border-brand-charcoal/10 focus:border-brand-terracotta focus:outline-hidden py-2.5 px-3 text-xs rounded-none font-sans"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-[9px] font-bold uppercase tracking-widest text-brand-charcoal/50">Country of Residence</label>
                <input
                  type="text"
                  required
                  placeholder="Germany"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="w-full bg-brand-cream/35 border border-brand-charcoal/10 focus:border-brand-terracotta focus:outline-hidden py-2.5 px-3 text-xs rounded-none font-sans"
                />
              </div>
            </div>

            {/* PHYSICAL SHIPPING ADDRESS SECTION */}
            {hasPhysical && (
              <div className="border border-brand-terracotta/20 bg-brand-cream/15 p-5 space-y-4 animate-in fade-in duration-300">
                <div className="flex items-center space-x-2 text-brand-terracotta border-b border-brand-terracotta/10 pb-2">
                  <Truck className="w-4 h-4 shrink-0" />
                  <h3 className="font-serif text-sm font-bold uppercase tracking-wider">Physical Product Shipping Address</h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1.5 sm:col-span-3">
                    <label className="block text-[9px] font-bold uppercase tracking-widest text-brand-charcoal/50">Street Address</label>
                    <input
                      type="text"
                      required={hasPhysical}
                      placeholder="Schillerstrasse 12"
                      value={streetAddress}
                      onChange={(e) => setStreetAddress(e.target.value)}
                      className="w-full bg-white border border-brand-charcoal/10 focus:border-brand-terracotta focus:outline-hidden py-2.5 px-3 text-xs rounded-none font-sans"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <label className="block text-[9px] font-bold uppercase tracking-widest text-brand-charcoal/50">City / State</label>
                    <input
                      type="text"
                      required={hasPhysical}
                      placeholder="Munich"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full bg-white border border-brand-charcoal/10 focus:border-brand-terracotta focus:outline-hidden py-2.5 px-3 text-xs rounded-none font-sans"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-[9px] font-bold uppercase tracking-widest text-brand-charcoal/50">Postal / Zip Code</label>
                    <input
                      type="text"
                      required={hasPhysical}
                      placeholder="80331"
                      value={postalCode}
                      onChange={(e) => setPostalCode(e.target.value)}
                      className="w-full bg-white border border-brand-charcoal/10 focus:border-brand-terracotta focus:outline-hidden py-2.5 px-3 text-xs rounded-none font-sans"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-[9px] font-bold uppercase tracking-widest text-brand-charcoal/50">Shipping Method / Region</label>
                    <select
                      value={shippingRegion}
                      onChange={(e) => setShippingRegion(e.target.value as any)}
                      className="w-full bg-white border border-brand-charcoal/10 focus:border-brand-terracotta focus:outline-hidden py-2.5 px-2 text-xs rounded-none font-sans font-medium"
                    >
                      <option value="Local">Local Namibia (N$ 80)</option>
                      <option value="Regional">Regional SADC (N$ 180)</option>
                      <option value="International">International Standard (N$ 340)</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            <div className="space-y-1.5">
              <label className="block text-[9px] font-bold uppercase tracking-widest text-brand-charcoal/50">Special requests / Notes (Optional)</label>
              <textarea
                rows={3}
                placeholder="We are self-driving. For experiences, let us know about standard checkpoints. For apparel, thank you!"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full bg-brand-cream/35 border border-brand-charcoal/10 focus:border-brand-terracotta focus:outline-hidden py-2 px-3 text-xs resize-none rounded-none font-sans"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-brand-charcoal hover:bg-brand-terracotta text-white font-bold py-3.5 px-4 flex items-center justify-center space-x-2 uppercase text-[10px] tracking-widest transition-all cursor-pointer rounded-none"
            >
              <span>Continue to Review</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Right Side Summary */}
          <div className="md:col-span-4">
            <OrderSummary subtotal={cartSubtotal} shipping={shippingCost} total={grandTotalNad} cartItems={cartItems} />
          </div>
        </form>
      )}

      {/* Step 2: Order Verification Review */}
      {step === 2 && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 animate-in fade-in duration-200">
          <div className="md:col-span-8 bg-white border border-brand-charcoal/10 p-6 sm:p-8 space-y-6">
            <h2 className="font-serif text-lg font-bold text-brand-charcoal border-b border-brand-charcoal/10 pb-3">2. Verify Your Order</h2>
            
            <div className="space-y-6">
              {/* Client information card */}
              <div className="bg-brand-cream border border-brand-charcoal/10 p-5 text-xs space-y-3 font-sans leading-relaxed">
                <h4 className="font-serif font-bold text-brand-charcoal text-sm border-b border-brand-charcoal/15 pb-1">Client Details:</h4>
                <p><span className="text-brand-charcoal/50 font-bold uppercase tracking-wider text-[9px] mr-2">Name:</span> {name}</p>
                <p><span className="text-brand-charcoal/50 font-bold uppercase tracking-wider text-[9px] mr-2">Email:</span> {email}</p>
                <p><span className="text-brand-charcoal/50 font-bold uppercase tracking-wider text-[9px] mr-2">WhatsApp:</span> {whatsapp}</p>
                <p><span className="text-brand-charcoal/50 font-bold uppercase tracking-wider text-[9px] mr-2">Country:</span> {country}</p>
                
                {hasPhysical && (
                  <div className="pt-2.5 border-t border-brand-charcoal/10 mt-2 space-y-1">
                    <h5 className="font-semibold text-brand-charcoal text-[11px] uppercase tracking-wider">Shipping Destination:</h5>
                    <p className="italic">
                      {streetAddress}, {city}, {postalCode}, {country}
                    </p>
                    <p className="text-[10px] text-brand-terracotta font-bold">
                      Shipping Rate: {shippingRegion === "Local" ? "Local Namibia" : shippingRegion === "Regional" ? "SADC regional" : "International standard"}
                    </p>
                  </div>
                )}
                
                {notes && <p><span className="text-brand-charcoal/50 font-bold uppercase tracking-wider text-[9px] mr-2">Notes:</span> {notes}</p>}
              </div>

              {/* Items List (Tours, Digital Tracks, Physical Products) */}
              <div className="space-y-4">
                <h4 className="text-[10px] font-bold uppercase tracking-widest text-brand-charcoal/40 border-b border-brand-charcoal/5 pb-1">
                  Ordered Items Breakdown:
                </h4>
                {cartItems.map((item) => (
                  <div key={item.cartId} className="flex items-start justify-between border-b border-brand-charcoal/10 pb-3 text-xs gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <span className={`text-[8px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-sm shrink-0 ${
                          item.productType === "experience" 
                            ? "bg-brand-terracotta/15 text-brand-terracotta" 
                            : item.productType === "route" 
                            ? "bg-brand-charcoal text-white" 
                            : "bg-brand-sand border border-brand-charcoal/10 text-brand-charcoal"
                        }`}>
                          {item.productType === "experience" ? "Experience" : item.productType === "route" ? "Digital Route" : "Physical Goods"}
                        </span>
                        <h5 className="font-bold text-brand-charcoal leading-tight">{item.title}</h5>
                      </div>
                      
                      <p className="text-[9px] text-brand-charcoal/50 font-sans leading-relaxed">
                        {item.productType === "experience" && (
                          <span className="flex items-center space-x-1">
                            <Calendar className="w-3 h-3 text-brand-terracotta mr-1 inline" />
                            <span>Tour Date: {item.date} | {item.guests} {item.guests && item.guests > 1 ? "guests" : "guest"}</span>
                          </span>
                        )}
                        {item.productType === "route" && (
                          <span className="flex items-center space-x-1 text-emerald-700 font-medium">
                            <Compass className="w-3 h-3 mr-1 inline" />
                            <span>Includes: GPX, maps, satellite coords, 10-page itinerary PDF</span>
                          </span>
                        )}
                        {item.productType === "product" && (
                          <span className="text-brand-charcoal/60">
                            {item.selectedVariant ? `Selected Option: ${item.selectedVariant}` : "Standard edition"}{" "}
                            &bull; Qty: {item.quantity}
                          </span>
                        )}
                      </p>
                    </div>
                    <span className="font-mono font-bold text-brand-terracotta shrink-0">
                      {formatPrice(item.priceNad * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-4 pt-4">
              <button
                onClick={() => setStep(1)}
                className="w-1/2 bg-brand-charcoal/5 hover:bg-brand-charcoal/10 text-brand-charcoal font-bold py-3 text-[10px] uppercase tracking-widest transition-all flex items-center justify-center space-x-1 cursor-pointer rounded-none"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Edit Info</span>
              </button>
              <button
                onClick={() => setStep(3)}
                className="w-1/2 bg-brand-charcoal hover:bg-brand-terracotta text-white font-bold py-3 text-[10px] uppercase tracking-widest transition-all flex items-center justify-center space-x-1 cursor-pointer rounded-none"
              >
                <span>Continue to Payment</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Right Summary */}
          <div className="md:col-span-4">
            <OrderSummary subtotal={cartSubtotal} shipping={shippingCost} total={grandTotalNad} cartItems={cartItems} />
          </div>
        </div>
      )}

      {/* Step 3: Secure Card Payment */}
      {step === 3 && (
        <form onSubmit={handlePaymentSubmit} className="grid grid-cols-1 md:grid-cols-12 gap-8 animate-in fade-in duration-200">
          <div className="md:col-span-8 bg-white border border-brand-charcoal/10 p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between border-b border-brand-charcoal/10 pb-3">
              <h2 className="font-serif text-lg font-bold text-brand-charcoal flex items-center space-x-2">
                <Lock className="w-4 h-4 text-brand-terracotta" />
                <span>3. Secure Payment Gateway</span>
              </h2>
              <span className="text-[10px] text-brand-charcoal/40 flex items-center space-x-1 font-bold uppercase tracking-wider">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>SSL Encrypted</span>
              </span>
            </div>

            {/* Simulated Payment fields */}
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="block text-[9px] font-bold uppercase tracking-widest text-brand-charcoal/50 font-sans">Cardholder Name</label>
                <input
                  type="text"
                  required
                  placeholder="JOHN DOE"
                  value={cardName}
                  onChange={(e) => setCardName(e.target.value.toUpperCase())}
                  className="w-full bg-brand-cream/35 border border-brand-charcoal/10 focus:border-brand-terracotta focus:outline-hidden py-2.5 px-3.5 text-xs rounded-none font-sans"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-[9px] font-bold uppercase tracking-widest text-brand-charcoal/50 font-sans">Credit Card Number</label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    placeholder="4000 1234 5678 9010"
                    maxLength={19}
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value.replace(/\s?/g, '').replace(/(\d{4})/g, '$1 ').trim())}
                    className="w-full bg-brand-cream/35 border border-brand-charcoal/10 focus:border-brand-terracotta focus:outline-hidden py-2.5 px-3.5 pl-10 text-xs rounded-none font-sans font-mono"
                  />
                  <CreditCard className="absolute left-3.5 top-3 w-4 h-4 text-brand-charcoal/40" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-[9px] font-bold uppercase tracking-widest text-brand-charcoal/50 font-sans">Expiration Date</label>
                  <input
                    type="text"
                    required
                    placeholder="MM/YY"
                    maxLength={5}
                    value={cardExpiry}
                    onChange={(e) => setCardExpiry(e.target.value)}
                    className="w-full bg-brand-cream/35 border border-brand-charcoal/10 focus:border-brand-terracotta focus:outline-hidden py-2.5 px-3.5 text-xs rounded-none font-sans"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-[9px] font-bold uppercase tracking-widest text-brand-charcoal/50 font-sans">CVV / CVC Code</label>
                  <input
                    type="password"
                    required
                    placeholder="123"
                    maxLength={3}
                    value={cardCvv}
                    onChange={(e) => setCardCvv(e.target.value)}
                    className="w-full bg-brand-cream/35 border border-brand-charcoal/10 focus:border-brand-terracotta focus:outline-hidden py-2.5 px-3.5 text-xs rounded-none font-sans"
                  />
                </div>
              </div>
            </div>

            {/* Simulated Payment disclaimer */}
            <div className="bg-brand-cream/50 border border-brand-charcoal/5 p-3.5 text-[10px] text-brand-charcoal/60 leading-relaxed font-sans">
              * Note: This is an AI Studio sandbox simulation. Transactions are processed securely in DEMO mode; no real charges will occur on your bank account.
            </div>

            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="w-2/5 bg-brand-charcoal/5 hover:bg-brand-charcoal/10 text-brand-charcoal font-bold py-3.5 text-[10px] uppercase tracking-widest transition-all flex items-center justify-center space-x-1 cursor-pointer rounded-none"
                disabled={isProcessing}
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Go Back</span>
              </button>
              <button
                type="submit"
                className="w-3/5 bg-brand-charcoal hover:bg-brand-terracotta text-white font-bold py-3.5 text-[10px] uppercase tracking-widest transition-all flex items-center justify-center space-x-2 cursor-pointer rounded-none"
                disabled={isProcessing}
              >
                {isProcessing ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin animate-duration-1000" />
                    <span>Authorizing...</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4 text-brand-terracotta animate-pulse" />
                    <span>Authorize {formatPrice(grandTotalNad)}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Summary */}
          <div className="md:col-span-4">
            <OrderSummary subtotal={cartSubtotal} shipping={shippingCost} total={grandTotalNad} cartItems={cartItems} />
          </div>
        </form>
      )}

      {/* Step 4: Purchase Success */}
      {step === 4 && confirmedOrder && (
        <div className="bg-white border border-brand-charcoal/10 p-8 sm:p-12 text-center space-y-8 animate-in zoom-in-95 duration-300 max-w-2xl mx-auto">
          <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 mx-auto">
            <Check className="w-8 h-8" />
          </div>

          <div className="space-y-3">
            <h2 className="font-serif text-3xl sm:text-4xl font-light text-brand-charcoal">Order & Travel Confirmed!</h2>
            <p className="text-xs sm:text-sm text-brand-charcoal/60 leading-relaxed font-sans">
              Your payment of <strong className="font-mono text-brand-terracotta">{formatPrice(confirmedOrder.totalPriceNad)}</strong> was authorized successfully. Thank you for choosing <strong>Kunene Trails</strong>. Your purchase directly supports Himba artisans and local northern conservancies.
            </p>
          </div>

          {/* Receipt Info Card */}
          <div className="bg-brand-cream/40 border border-brand-charcoal/10 p-5 text-left text-xs space-y-2.5 max-w-md mx-auto">
            <div className="flex justify-between border-b border-brand-charcoal/10 pb-2.5 font-bold text-brand-charcoal">
              <span>Order Number:</span>
              <span className="font-mono text-brand-terracotta">{confirmedOrder.orderId}</span>
            </div>
            <p><span className="text-brand-charcoal/50 font-bold uppercase tracking-wider text-[9px] mr-2">Client Name:</span> {confirmedOrder.customerName}</p>
            <p><span className="text-brand-charcoal/50 font-bold uppercase tracking-wider text-[9px] mr-2">Receipt Email:</span> {confirmedOrder.customerEmail}</p>
            <p><span className="text-brand-charcoal/50 font-bold uppercase tracking-wider text-[9px] mr-2">WhatsApp:</span> {confirmedOrder.customerWhatsapp}</p>
            {hasPhysical && (
              <p>
                <span className="text-brand-charcoal/50 font-bold uppercase tracking-wider text-[9px] mr-2">Ships to:</span>{" "}
                <span className="italic font-medium">{streetAddress}, {city}, {postalCode}, {country}</span>
              </p>
            )}
            <p><span className="text-brand-charcoal/50 font-bold uppercase tracking-wider text-[9px] mr-2">Total Charged:</span> <span className="font-mono font-bold text-brand-terracotta">{formatPrice(confirmedOrder.totalPriceNad)}</span></p>
          </div>

          {downloadNotice && (
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-3 text-xs font-semibold max-w-md mx-auto animate-pulse">
              {downloadNotice}
            </div>
          )}

          {/* Renders digital delivery section if route was purchased */}
          {confirmedOrder.items.some((item) => item.productType === "route") && (
            <div className="border border-brand-charcoal/10 bg-brand-cream p-6 space-y-4 max-w-md mx-auto text-left">
              <h4 className="font-serif font-bold text-brand-charcoal text-sm flex items-center justify-center gap-2">
                <Download className="w-4 h-4 text-brand-terracotta" />
                <span>Instant Digital Downloads Ready</span>
              </h4>
              <p className="text-[11px] text-brand-charcoal/60 leading-relaxed text-center font-sans">
                Download your purchased route files instantly to your device for offline navigation:
              </p>
              <div className="flex flex-col gap-2">
                {confirmedOrder.items
                  .filter((item) => item.productType === "route")
                  .map((routeItem) => (
                    <div key={routeItem.cartId} className="space-y-1.5">
                      <button
                        onClick={() => triggerDownload(`${routeItem.title} Booklet Guide`)}
                        className="flex items-center justify-between p-3 bg-white border border-brand-charcoal/10 hover:border-brand-terracotta text-xs font-semibold text-brand-charcoal transition-all cursor-pointer rounded-none text-left w-full"
                      >
                        <span className="truncate">{routeItem.title} - Full Itinerary (PDF)</span>
                        <Download className="w-4 h-4 text-brand-terracotta shrink-0" />
                      </button>
                      <button
                        onClick={() => triggerDownload(`${routeItem.title} High-precision GPX Map`)}
                        className="flex items-center justify-between p-3 bg-white border border-brand-charcoal/10 hover:border-brand-terracotta text-xs font-semibold text-brand-charcoal transition-all cursor-pointer rounded-none text-left w-full"
                      >
                        <span className="truncate">{routeItem.title} - GPS Track Logs (GPX)</span>
                        <Download className="w-4 h-4 text-brand-terracotta shrink-0" />
                      </button>
                    </div>
                  ))}
              </div>
            </div>
          )}

          {/* Dynamic informational feedback */}
          <div className="space-y-4 max-w-md mx-auto text-xs text-brand-charcoal/50 leading-relaxed">
            <p>
              * A confirmation copy of your receipt, digital map tracks, and Himba cultural etiquette PDF was dispatched to <strong>{confirmedOrder.customerEmail}</strong>. 
            </p>
            {hasPhysical && (
              <p className="text-brand-terracotta font-semibold">
                * Your physical items are being prepared at Opuwo Craft Cooperative and will ship tracked within 24-48 hours. Tracking details will be messaged to you on WhatsApp at {confirmedOrder.customerWhatsapp}.
              </p>
            )}
            
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                onClick={() => setTab("downloads")}
                className="w-full sm:w-1/2 bg-brand-charcoal hover:bg-brand-terracotta text-white font-bold py-3 text-[10px] uppercase tracking-widest transition-all cursor-pointer rounded-none"
              >
                Go to My Account
              </button>
              <button
                onClick={() => { setStep(1); setTab("home"); }}
                className="w-full sm:w-1/2 bg-brand-charcoal/5 hover:bg-brand-charcoal/10 text-brand-charcoal font-bold py-3 text-[10px] uppercase tracking-widest transition-all cursor-pointer rounded-none"
              >
                Back to Homepage
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Order Summary sidebar subcomponent
interface OrderSummaryProps {
  subtotal: number;
  shipping: number;
  total: number;
  cartItems: CartItem[];
}

function OrderSummary({ subtotal, shipping, total, cartItems }: OrderSummaryProps) {
  const { formatPrice } = useCurrency();
  return (
    <div className="bg-brand-cream border border-brand-charcoal/10 p-5 space-y-4">
      <div className="flex items-center justify-between border-b border-brand-charcoal/5 pb-2">
        <h3 className="font-serif font-bold text-brand-charcoal text-sm">Order Summary</h3>
        <CurrencySelector showIcon={false} />
      </div>
      
      <div className="divide-y divide-brand-charcoal/10 text-xs">
        {cartItems.map((item) => (
          <div key={item.cartId} className="py-3 flex justify-between gap-3 font-sans">
            <div className="min-w-0">
              <p className="font-bold text-brand-charcoal truncate leading-normal">{item.title}</p>
              <p className="text-[10px] text-brand-charcoal/45 uppercase tracking-wider mt-0.5">
                {item.productType === "experience" ? "Tour Booking" : item.productType === "route" ? "Digital Route" : "Physical Goods"}{" "}
                &bull; Qty: {item.quantity}
              </p>
              {item.selectedVariant && (
                <p className="text-[9px] text-brand-terracotta italic mt-0.5">
                  Option: {item.selectedVariant}
                </p>
              )}
            </div>
            <span className="font-mono text-brand-charcoal/70 shrink-0 font-bold self-start">{formatPrice(item.priceNad * item.quantity)}</span>
          </div>
        ))}
      </div>

      <div className="border-t border-brand-charcoal/10 pt-4 space-y-2 text-xs">
        <div className="flex justify-between items-baseline text-brand-charcoal/60">
          <span>Items Subtotal:</span>
          <span className="font-mono font-bold">{formatPrice(subtotal)}</span>
        </div>
        {shipping > 0 && (
          <div className="flex justify-between items-baseline text-brand-charcoal/60">
            <span>Tracked Shipping:</span>
            <span className="font-mono font-bold">{formatPrice(shipping)}</span>
          </div>
        )}
        
        <div className="border-t border-brand-charcoal/10 pt-3 flex justify-between items-baseline font-serif font-bold text-brand-charcoal">
          <span>Grand Total:</span>
          <div className="text-right">
            <span className="text-brand-terracotta font-mono text-lg font-bold">{formatPrice(total)}</span>
            <span className="block font-sans font-normal text-[9px] text-brand-charcoal/40 uppercase tracking-widest mt-0.5">VAT, levies & fees included</span>
          </div>
        </div>
      </div>
    </div>
  );
}
