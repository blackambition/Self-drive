/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Download, Compass, Calendar, CheckCircle2, History, AlertCircle, ShieldCheck } from "lucide-react";
import { Order } from "../types";

interface DownloadsViewProps {
  orders: Order[];
  setTab: (tab: string) => void;
}

export default function DownloadsView({ orders, setTab }: DownloadsViewProps) {
  const [downloadNotice, setDownloadNotice] = useState<string | null>(null);

  const triggerDownload = (fileName: string) => {
    setDownloadNotice(`Preparing download for: ${fileName}`);
    setTimeout(() => {
      setDownloadNotice(null);
    }, 4000);
  };

  // If there are no orders
  if (orders.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center space-y-6 animate-in fade-in duration-300">
        <div className="p-4 bg-brand-cream border border-brand-charcoal/10 rounded-full w-16 h-16 flex items-center justify-center text-brand-charcoal/40 mx-auto">
          <History className="w-8 h-8" />
        </div>
        <div className="space-y-2">
          <h2 className="font-serif text-xl sm:text-2xl font-light text-brand-charcoal">No Purchased Itineraries Yet</h2>
          <p className="text-xs sm:text-sm text-brand-charcoal/60 max-w-md mx-auto font-sans leading-relaxed">
            Once you complete a checkout for our digital route packages or bookable cultural tours, your invoice logs and GPX file downloads will appear here instantly.
          </p>
        </div>
        <button
          onClick={() => setTab("routes")}
          className="px-6 py-3.5 bg-brand-charcoal hover:bg-brand-terracotta text-white font-bold text-[10px] uppercase tracking-widest transition-colors cursor-pointer rounded-none"
        >
          Explore Route Packs
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 space-y-8 animate-in fade-in duration-300">
      {/* Title Header */}
      <div className="space-y-2 border-b border-brand-charcoal/10 pb-6">
        <span className="text-brand-terracotta font-sans font-bold text-[10px] uppercase tracking-[0.3em] block">Customer Portal</span>
        <h1 className="font-serif text-3xl sm:text-4xl font-light text-brand-charcoal leading-tight">
          Your Purchased <span className="italic font-normal">Expeditions</span>
        </h1>
        <p className="text-xs sm:text-sm text-brand-charcoal/60 leading-relaxed font-sans mt-3">
          Re-download your GPX maps, review booking vouchers, and keep track of your local Himba cultural guide allocations.
        </p>
      </div>

      {downloadNotice && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-3 text-xs font-semibold animate-pulse">
          {downloadNotice}
        </div>
      )}

      {/* Orders List */}
      <div className="space-y-6">
        {orders.map((order) => (
          <div key={order.orderId} className="bg-white border border-brand-charcoal/10 overflow-hidden">
            {/* Header info */}
            <div className="px-5 py-4 bg-brand-cream border-b border-brand-charcoal/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs font-sans">
              <div className="space-y-1">
                <span className="text-brand-charcoal/40 block font-bold uppercase tracking-widest text-[9px]">Order Reference</span>
                <span className="font-mono font-bold text-brand-charcoal">{order.orderId}</span>
              </div>
              <div className="space-y-1">
                <span className="text-brand-charcoal/40 block font-bold uppercase tracking-widest text-[9px]">Date Purchased</span>
                <span className="font-bold text-brand-charcoal/80">{order.purchaseDate}</span>
              </div>
              <div className="space-y-1 text-left sm:text-right">
                <span className="text-brand-charcoal/40 block font-bold uppercase tracking-widest text-[9px]">Payment Status</span>
                <span className="inline-flex items-center space-x-1 text-emerald-700 font-bold">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span className="uppercase tracking-wider text-[9px]">Authorized ({order.paymentStatus})</span>
                </span>
              </div>
            </div>

            {/* Items inside this order */}
            <div className="p-5 sm:p-6 divide-y divide-brand-charcoal/10 space-y-4">
              {order.items.map((item, idx) => (
                <div key={idx} className="pt-4 first:pt-0 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-2 text-left">
                    <span className="inline-block text-[9px] font-bold uppercase tracking-widest text-brand-terracotta bg-brand-cream px-2.5 py-1">
                      {item.productType === "experience" ? "Cultural Experience" : "Digital Itinerary"}
                    </span>
                    <h3 className="font-serif font-bold text-brand-charcoal text-base">{item.title}</h3>
                    
                    {/* Dynamic info */}
                    {item.productType === "experience" && (
                      <div className="flex space-x-4 text-[10px] text-brand-charcoal/50 uppercase font-bold tracking-wider">
                        <span>Date Booked: {item.date}</span>
                        <span>&bull;</span>
                        <span>Guests: {item.guests}</span>
                      </div>
                    )}
                    {item.productType === "route" && (
                      <p className="text-[11px] text-brand-charcoal/50 font-sans">Instant offline GPX/PDF package</p>
                    )}
                  </div>

                  {/* Actions for this item */}
                  <div className="shrink-0 flex gap-2">
                    {item.productType === "route" ? (
                      <div className="flex flex-wrap gap-2">
                        <button
                          onClick={() => triggerDownload(`${item.title} - Detailed Guide PDF`)}
                          className="px-3.5 py-2 bg-brand-charcoal/5 hover:bg-brand-charcoal/10 text-brand-charcoal text-[9px] font-bold uppercase tracking-widest transition-colors flex items-center space-x-1.5 cursor-pointer rounded-none"
                        >
                          <Download className="w-3.5 h-3.5 text-brand-charcoal/60" />
                          <span>PDF Book</span>
                        </button>
                        <button
                          onClick={() => triggerDownload(`${item.title} - High-accuracy GPX Log`)}
                          className="px-3.5 py-2 bg-brand-charcoal hover:bg-brand-terracotta text-white text-[9px] font-bold uppercase tracking-widest transition-colors flex items-center space-x-1.5 cursor-pointer rounded-none"
                        >
                          <Download className="w-3.5 h-3.5 text-brand-cream/80" />
                          <span>GPX Track</span>
                        </button>
                      </div>
                    ) : (
                      <div className="bg-emerald-50 border border-emerald-200 p-3 text-xs text-emerald-800 flex items-start space-x-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <div>
                          <p className="font-bold">Booking Active</p>
                          <p className="text-[10px] text-emerald-600 mt-0.5 font-sans">Accredited guide allocated in Opuwo. Meet at boma camp.</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Receipt Summary */}
            <div className="bg-brand-cream/30 border-t border-brand-charcoal/10 p-4 text-xs flex justify-between items-center text-brand-charcoal/50">
              <span className="font-bold uppercase tracking-wider text-[9px]">Grand Total:</span>
              <span className="font-mono font-bold text-brand-terracotta">N$ {order.totalPriceNad.toLocaleString()}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
