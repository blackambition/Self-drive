/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Check, ShieldCheck, Mail, ArrowRight, Download, CreditCard, Lock, ArrowLeft, RefreshCw, Smartphone, Globe } from "lucide-react";
import { CartItem, Order } from "../types";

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
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);

  // Form Fields
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [country, setCountry] = useState("Germany");
  const [notes, setNotes] = useState("");

  // Payment Fields
  const [cardName, setCardName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");

  const [isProcessing, setIsProcessing] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);
  const [downloadNotice, setDownloadNotice] = useState<string | null>(null);

  const totalNad = cartItems.reduce((acc, item) => acc + item.priceNad * item.quantity, 0);

  const handleStep1Submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && email.trim() && whatsapp.trim()) {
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
        totalPriceNad: totalNad,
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
    setDownloadNotice(`Preparing download for: ${fileName}`);
    setTimeout(() => {
      setDownloadNotice(null);
    }, 4000);
  };

  if (cartItems.length === 0 && step !== 4) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center space-y-6 animate-in fade-in duration-300">
        <h2 className="font-serif text-3xl font-light text-brand-charcoal">Checkout is empty</h2>
        <p className="text-brand-charcoal/60 text-xs sm:text-sm font-sans">Please add some cultural experiences or route packages to your cart before proceeding.</p>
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
            { num: 1, label: "Client Info" },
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

      {/* Step 1: Customer Details */}
      {step === 1 && (
        <form onSubmit={handleStep1Submit} className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2 bg-white border border-brand-charcoal/10 p-6 sm:p-8 space-y-5">
            <h2 className="font-serif text-lg font-bold text-brand-charcoal border-b border-brand-charcoal/10 pb-3">1. Traveler Information</h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-[9px] font-bold uppercase tracking-widest text-brand-charcoal/50">Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-brand-cream/35 border border-brand-charcoal/10 focus:border-brand-terracotta focus:outline-hidden py-2.5 px-3 text-xs rounded-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-[9px] font-bold uppercase tracking-widest text-brand-charcoal/50">Email Address (For PDFs/Vouchers)</label>
                <input
                  type="email"
                  required
                  placeholder="john@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-brand-cream/35 border border-brand-charcoal/10 focus:border-brand-terracotta focus:outline-hidden py-2.5 px-3 text-xs rounded-none"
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
                  className="w-full bg-brand-cream/35 border border-brand-charcoal/10 focus:border-brand-terracotta focus:outline-hidden py-2.5 px-3 text-xs rounded-none"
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
                  className="w-full bg-brand-cream/35 border border-brand-charcoal/10 focus:border-brand-terracotta focus:outline-hidden py-2.5 px-3 text-xs rounded-none"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-[9px] font-bold uppercase tracking-widest text-brand-charcoal/50">Special requests / Car specifications (Optional)</label>
              <textarea
                rows={3}
                placeholder="We are driving a Toyota Hilux double cab. Please let us know if there are high river crossings."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full bg-brand-cream/35 border border-brand-charcoal/10 focus:border-brand-terracotta focus:outline-hidden py-2 px-3 text-xs resize-none rounded-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-brand-charcoal hover:bg-brand-terracotta text-white font-bold py-3.5 px-4 flex items-center justify-center space-x-2 uppercase text-[10px] tracking-widest transition-colors cursor-pointer rounded-none"
            >
              <span>Continue to Review</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Right Side Summary */}
          <div className="md:col-span-1">
            <OrderSummary totalNad={totalNad} cartItems={cartItems} />
          </div>
        </form>
      )}

      {/* Step 2: Order Verification Review */}
      {step === 2 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 animate-in fade-in duration-200">
          <div className="md:col-span-2 bg-white border border-brand-charcoal/10 p-6 sm:p-8 space-y-6">
            <h2 className="font-serif text-lg font-bold text-brand-charcoal border-b border-brand-charcoal/10 pb-3">2. Verify Your Order</h2>
            
            <div className="space-y-5">
              {/* Client specifications panel */}
              <div className="bg-brand-cream border border-brand-charcoal/10 p-5 text-xs space-y-2.5 font-sans leading-relaxed">
                <h4 className="font-serif font-bold text-brand-charcoal text-sm">Delivery Details:</h4>
                <p><span className="text-brand-charcoal/50 font-bold uppercase tracking-wider text-[9px]">Name:</span> {name}</p>
                <p><span className="text-brand-charcoal/50 font-bold uppercase tracking-wider text-[9px]">Email:</span> {email}</p>
                <p><span className="text-brand-charcoal/50 font-bold uppercase tracking-wider text-[9px]">WhatsApp:</span> {whatsapp}</p>
                <p><span className="text-brand-charcoal/50 font-bold uppercase tracking-wider text-[9px]">Country:</span> {country}</p>
                {notes && <p><span className="text-brand-charcoal/50 font-bold uppercase tracking-wider text-[9px]">Notes:</span> {notes}</p>}
              </div>

              {/* Items List */}
              <div className="space-y-3">
                <h4 className="text-[10px] font-bold uppercase tracking-widest text-brand-charcoal/40">Products in Cart:</h4>
                {cartItems.map((item) => (
                  <div key={item.cartId} className="flex items-center justify-between border-b border-brand-charcoal/10 pb-3 text-xs">
                    <div>
                      <h5 className="font-bold text-brand-charcoal">{item.title}</h5>
                      <p className="text-[9px] text-brand-charcoal/50 font-sans mt-0.5 uppercase tracking-wider">
                        {item.productType === "experience" 
                          ? `Tour Date: ${item.date} | ${item.guests} guests`
                          : "Instant Digital Download Pack"
                        }
                      </p>
                    </div>
                    <span className="font-mono font-bold text-brand-terracotta">N$ {(item.priceNad * item.quantity).toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-4 pt-4">
              <button
                onClick={() => setStep(1)}
                className="w-1/2 bg-brand-charcoal/5 hover:bg-brand-charcoal/10 text-brand-charcoal font-bold py-3 text-[10px] uppercase tracking-widest transition-colors flex items-center justify-center space-x-1 cursor-pointer rounded-none"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Edit Info</span>
              </button>
              <button
                onClick={() => setStep(3)}
                className="w-1/2 bg-brand-charcoal hover:bg-brand-terracotta text-white font-bold py-3 text-[10px] uppercase tracking-widest transition-colors flex items-center justify-center space-x-1 cursor-pointer rounded-none"
              >
                <span>Continue to Payment</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Right Summary */}
          <div className="md:col-span-1">
            <OrderSummary totalNad={totalNad} cartItems={cartItems} />
          </div>
        </div>
      )}

      {/* Step 3: Secure Card Payment */}
      {step === 3 && (
        <form onSubmit={handlePaymentSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-8 animate-in fade-in duration-200">
          <div className="md:col-span-2 bg-white border border-brand-charcoal/10 p-6 sm:p-8 space-y-6">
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
                <label className="block text-[9px] font-bold uppercase tracking-widest text-brand-charcoal/50">Cardholder Name</label>
                <input
                  type="text"
                  required
                  placeholder="JOHN DOE"
                  value={cardName}
                  onChange={(e) => setCardName(e.target.value.toUpperCase())}
                  className="w-full bg-brand-cream/35 border border-brand-charcoal/10 focus:border-brand-terracotta focus:outline-hidden py-2.5 px-3.5 text-xs rounded-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-[9px] font-bold uppercase tracking-widest text-brand-charcoal/50">Credit Card Number</label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    placeholder="4000 1234 5678 9010"
                    maxLength={19}
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value.replace(/\s?/g, '').replace(/(\d{4})/g, '$1 ').trim())}
                    className="w-full bg-brand-cream/35 border border-brand-charcoal/10 focus:border-brand-terracotta focus:outline-hidden py-2.5 px-3.5 pl-10 text-xs rounded-none"
                  />
                  <CreditCard className="absolute left-3.5 top-3 w-4 h-4 text-brand-charcoal/40" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-[9px] font-bold uppercase tracking-widest text-brand-charcoal/50">Expiration Date</label>
                  <input
                    type="text"
                    required
                    placeholder="MM/YY"
                    maxLength={5}
                    value={cardExpiry}
                    onChange={(e) => setCardExpiry(e.target.value)}
                    className="w-full bg-brand-cream/35 border border-brand-charcoal/10 focus:border-brand-terracotta focus:outline-hidden py-2.5 px-3.5 text-xs rounded-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-[9px] font-bold uppercase tracking-widest text-brand-charcoal/50">CVV / CVC Code</label>
                  <input
                    type="password"
                    required
                    placeholder="123"
                    maxLength={3}
                    value={cardCvv}
                    onChange={(e) => setCardCvv(e.target.value)}
                    className="w-full bg-brand-cream/35 border border-brand-charcoal/10 focus:border-brand-terracotta focus:outline-hidden py-2.5 px-3.5 text-xs rounded-none"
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
                className="w-2/5 bg-brand-charcoal/5 hover:bg-brand-charcoal/10 text-brand-charcoal font-bold py-3.5 text-[10px] uppercase tracking-widest transition-colors flex items-center justify-center space-x-1 cursor-pointer rounded-none"
                disabled={isProcessing}
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Go Back</span>
              </button>
              <button
                type="submit"
                className="w-3/5 bg-brand-charcoal hover:bg-brand-terracotta text-white font-bold py-3.5 text-[10px] uppercase tracking-widest transition-colors flex items-center justify-center space-x-2 cursor-pointer rounded-none"
                disabled={isProcessing}
              >
                {isProcessing ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Authorizing...</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4 text-brand-terracotta" />
                    <span>Authorize N$ {totalNad.toLocaleString()}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Summary */}
          <div className="md:col-span-1">
            <OrderSummary totalNad={totalNad} cartItems={cartItems} />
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
            <h2 className="font-serif text-3xl sm:text-4xl font-light text-brand-charcoal">Adventure Confirmed!</h2>
            <p className="text-xs sm:text-sm text-brand-charcoal/60 leading-relaxed font-sans">
              Your secure payment was accepted. Thank you for booking with <strong>Kunene Trails</strong>. Your economic contribution actively supports community water wells and conservancies in Opuwo, Namibia.
            </p>
          </div>

          {/* Receipt Info Card */}
          <div className="bg-brand-cream/40 border border-brand-charcoal/10 p-5 text-left text-xs space-y-2.5 max-w-md mx-auto">
            <div className="flex justify-between border-b border-brand-charcoal/10 pb-2.5 font-bold text-brand-charcoal">
              <span>Order Number:</span>
              <span className="font-mono text-brand-terracotta">{confirmedOrder.orderId}</span>
            </div>
            <p><span className="text-brand-charcoal/50 font-bold uppercase tracking-wider text-[9px] mr-1">Client Name:</span> {confirmedOrder.customerName}</p>
            <p><span className="text-brand-charcoal/50 font-bold uppercase tracking-wider text-[9px] mr-1">Receipt Email:</span> {confirmedOrder.customerEmail}</p>
            <p><span className="text-brand-charcoal/50 font-bold uppercase tracking-wider text-[9px] mr-1">Total Charged:</span> <span className="font-mono font-bold text-brand-terracotta">N$ {confirmedOrder.totalPriceNad.toLocaleString()}</span></p>
          </div>

          {downloadNotice && (
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-3 text-xs font-semibold max-w-md mx-auto animate-pulse">
              {downloadNotice}
            </div>
          )}

          {/* Renders dynamic download files if digital routes were purchased! */}
          {confirmedOrder.items.some((item) => item.productType === "route") && (
            <div className="border border-brand-charcoal/10 bg-brand-cream p-6 space-y-4 max-w-md mx-auto text-left">
              <h4 className="font-serif font-bold text-brand-charcoal text-sm flex items-center justify-center gap-2">
                <Download className="w-4 h-4 text-brand-terracotta" />
                <span>Download Your Purchased GPS Itineraries</span>
              </h4>
              <p className="text-[11px] text-brand-charcoal/60 leading-relaxed text-center font-sans">
                Click below to download your high-precision GPX maps and daily milestone booklets instantly for offline navigation:
              </p>
              <div className="flex flex-col gap-2.5">
                {confirmedOrder.items
                  .filter((item) => item.productType === "route")
                  .map((routeItem) => (
                    <div key={routeItem.cartId} className="flex flex-col gap-2">
                      <button
                        onClick={() => triggerDownload(`${routeItem.title} - Detailed Guide PDF`)}
                        className="flex items-center justify-between p-3 bg-white border border-brand-charcoal/10 hover:border-brand-terracotta text-xs font-semibold text-brand-charcoal transition-all cursor-pointer rounded-none text-left w-full"
                      >
                        <span className="truncate">{routeItem.title} (PDF)</span>
                        <Download className="w-4 h-4 text-brand-terracotta shrink-0" />
                      </button>
                      <button
                        onClick={() => triggerDownload(`${routeItem.title} - High-precision GPX Log`)}
                        className="flex items-center justify-between p-3 bg-white border border-brand-charcoal/10 hover:border-brand-terracotta text-xs font-semibold text-brand-charcoal transition-all cursor-pointer rounded-none text-left w-full"
                      >
                        <span className="truncate">{routeItem.title} (GPX Track Log)</span>
                        <Download className="w-4 h-4 text-brand-terracotta shrink-0" />
                      </button>
                    </div>
                  ))}
              </div>
            </div>
          )}

          {/* Dynamic feedback instructions */}
          <div className="space-y-4 max-w-md mx-auto">
            <p className="text-[10px] text-brand-charcoal/40 leading-relaxed font-sans">
              * A copy of your PDF vouchers, cultural etiquette handbook, and GPS tracks was sent to <strong>{confirmedOrder.customerEmail}</strong>. If you booked a village visit, your accredited guide will text you on WhatsApp at <strong>{confirmedOrder.customerWhatsapp}</strong>.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                onClick={() => setTab("downloads")}
                className="w-full sm:w-1/2 bg-brand-charcoal hover:bg-brand-terracotta text-white font-bold py-3 text-[10px] uppercase tracking-widest transition-colors cursor-pointer rounded-none"
              >
                Go to My Account
              </button>
              <button
                onClick={() => { setStep(1); setTab("home"); }}
                className="w-full sm:w-1/2 bg-brand-charcoal/5 hover:bg-brand-charcoal/10 text-brand-charcoal font-bold py-3 text-[10px] uppercase tracking-widest transition-colors cursor-pointer rounded-none"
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
function OrderSummary({ totalNad, cartItems }: { totalNad: number; cartItems: CartItem[] }) {
  return (
    <div className="bg-brand-cream border border-brand-charcoal/10 p-5 space-y-4">
      <h3 className="font-serif font-bold text-brand-charcoal text-sm">Booking Summary</h3>
      
      <div className="divide-y divide-brand-charcoal/10 text-xs">
        {cartItems.map((item) => (
          <div key={item.cartId} className="py-3 flex justify-between gap-2 font-sans">
            <div>
              <p className="font-bold text-brand-charcoal line-clamp-1">{item.title}</p>
              <p className="text-[10px] text-brand-charcoal/45 uppercase tracking-wider mt-0.5">Qty: {item.quantity}</p>
            </div>
            <span className="font-mono text-brand-charcoal/70 shrink-0 font-bold">N$ {(item.priceNad * item.quantity).toLocaleString()}</span>
          </div>
        ))}
      </div>

      <div className="border-t border-brand-charcoal/10 pt-4 flex justify-between items-baseline font-serif font-bold text-brand-charcoal">
        <span>Total:</span>
        <div className="text-right">
          <span className="text-brand-terracotta font-mono text-lg font-bold">N$ {totalNad.toLocaleString()}</span>
          <span className="block font-sans font-normal text-[9px] text-brand-charcoal/40 uppercase tracking-widest mt-0.5">&asymp; R {totalNad.toLocaleString()} (ZAR)</span>
        </div>
      </div>
    </div>
  );
}
