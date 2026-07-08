/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { X, Trash2, Calendar, Users, ShoppingBag, ArrowRight } from "lucide-react";
import { CartItem } from "../types";
import { useCurrency } from "./CurrencyContext";
import CurrencySelector from "./CurrencySelector";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onRemoveItem: (cartId: string) => void;
  onUpdateQuantity: (cartId: string, quantity: number) => void;
  onCheckout: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onRemoveItem,
  onUpdateQuantity,
  onCheckout,
}: CartDrawerProps) {
  if (!isOpen) return null;

  const { formatPrice } = useCurrency();

  const totalNad = cartItems.reduce((acc, item) => acc + item.priceNad * item.quantity, 0);


  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Overlay */}
      <div 
        className="absolute inset-0 bg-stone-900/40 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col h-full animate-in slide-in-from-right duration-300">
          {/* Header */}
          <div className="px-6 py-5 border-b border-stone-100 flex items-center justify-between bg-stone-50">
            <div className="flex items-center space-x-2">
              <ShoppingBag className="w-5 h-5 text-amber-600" />
              <h2 className="text-base font-serif font-bold text-stone-900">Your Booking Cart</h2>
            </div>
            <div className="flex items-center space-x-3">
              <CurrencySelector showIcon={false} />
              <button
                onClick={onClose}
                className="text-stone-400 hover:text-stone-600 p-1.5 rounded-full hover:bg-stone-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
            {cartItems.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-3 py-12">
                <div className="p-4 bg-stone-50 rounded-full text-stone-300 border border-stone-100">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-stone-700 text-sm">Your cart is empty</h3>
                  <p className="text-xs text-stone-400 max-w-xs mt-1">
                    Explore our cultural experiences or premium self-drive routes to plan your adventure.
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="text-xs font-bold text-amber-600 hover:text-amber-700 uppercase tracking-wider underline pt-2"
                >
                  Continue Browsing
                </button>
              </div>
            ) : (
              cartItems.map((item) => (
                <div 
                  key={item.cartId}
                  className="flex items-start space-x-4 p-3 border border-stone-100 hover:border-stone-200/80 rounded-xl bg-white shadow-xs transition-all"
                >
                  {/* Product Image */}
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-16 h-16 rounded-lg object-cover bg-stone-50 shrink-0"
                    referrerPolicy="no-referrer"
                  />

                  {/* Product Info */}
                  <div className="flex-1 min-w-0">
                    <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded mb-1">
                      {item.productType === "experience" ? "Cultural Tour" : item.productType === "route" ? "Digital Route" : "Physical Product"}
                    </span>
                    <h4 className="text-xs font-bold text-stone-900 truncate">{item.title}</h4>
                    <p className="text-[11px] text-stone-500 mt-0.5 font-semibold">
                      Price: {formatPrice(item.priceNad)}
                    </p>

                    {/* Meta information for experiences */}
                    {item.productType === "experience" && (
                      <div className="flex flex-wrap gap-x-3 gap-y-1 mt-1.5 text-[10px] text-stone-400">
                        {item.date && (
                          <span className="flex items-center space-x-1">
                            <Calendar className="w-3 h-3 text-amber-500/80" />
                            <span>{item.date}</span>
                          </span>
                        )}
                        {item.guests && (
                          <span className="flex items-center space-x-1">
                            <Users className="w-3 h-3 text-amber-500/80" />
                            <span>{item.guests} {item.guests > 1 ? "guests" : "guest"}</span>
                          </span>
                        )}
                      </div>
                    )}

                    {/* Meta info for routes */}
                    {item.productType === "route" && (
                      <div className="flex items-center space-x-1 mt-1 text-[10px] text-stone-400">
                        <span className="bg-stone-50 text-stone-500 border border-stone-100 rounded px-1.5 py-0.5">
                          Instant GPX / PDF Download
                        </span>
                      </div>
                    )}

                    {/* Meta info for physical products */}
                    {item.productType === "product" && (
                      <div className="flex flex-col gap-1 mt-1.5 text-[10px] text-stone-400">
                        {item.selectedVariant && (
                          <span className="inline-block bg-stone-100 text-stone-600 border border-stone-200/50 rounded px-1.5 py-0.5 self-start">
                            Variant: {item.selectedVariant}
                          </span>
                        )}
                        <span className="text-[9px] text-stone-400 italic">Ships from Opuwo</span>
                      </div>
                    )}

                    {/* Actions */}
                    <div className="flex items-center justify-between mt-3">
                      {/* Quantity Selector */}
                      <div className="flex items-center border border-stone-200 rounded-md bg-stone-50 overflow-hidden">
                        <button
                          onClick={() => onUpdateQuantity(item.cartId, Math.max(1, item.quantity - 1))}
                          className="px-2 py-0.5 text-xs font-bold text-stone-600 hover:bg-stone-100 transition-colors"
                          disabled={item.productType === "route"} // Itineraries are digital downloads, normally quantity is 1
                        >
                          -
                        </button>
                        <span className="px-2.5 py-0.5 text-xs font-medium text-stone-800 bg-white border-x border-stone-200">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(item.cartId, item.quantity + 1)}
                          className="px-2 py-0.5 text-xs font-bold text-stone-600 hover:bg-stone-100 transition-colors"
                          disabled={item.productType === "route"} // Digital route is buy-once
                        >
                          +
                        </button>
                      </div>

                      {/* Remove Button */}
                      <button
                        onClick={() => onRemoveItem(item.cartId)}
                        className="text-stone-400 hover:text-red-600 p-1 rounded-md hover:bg-stone-50 transition-colors"
                        title="Remove item"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Pricing Summary & CTA */}
          {cartItems.length > 0 && (
            <div className="border-t border-stone-100 bg-stone-50 px-6 py-5 space-y-4">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-stone-500 text-xs">
                  <span>Booking Subtotal</span>
                  <span className="font-semibold">{formatPrice(totalNad)}</span>
                </div>
                <div className="flex items-center justify-between text-stone-900 font-serif font-bold text-base border-t border-stone-200/50 pt-2">
                  <span>Grand Total</span>
                  <div className="text-right">
                    <span className="block text-amber-700">{formatPrice(totalNad)}</span>
                    <div className="text-[10px] text-stone-400 font-normal font-sans mt-0.5">
                      Prices dynamically updated with live rates
                    </div>
                  </div>
                </div>
              </div>

              {/* Secure Checkout Warning */}
              <div className="bg-amber-100/40 border border-amber-600/10 rounded-lg p-3 text-[10px] text-stone-600 leading-relaxed">
                We accept secure credit cards, PayPal, and local EFT payments. Digital route downloads will be delivered instantly after confirmation.
              </div>

              {/* Checkout Button */}
              <button
                onClick={onCheckout}
                className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-3.5 px-4 rounded-lg flex items-center justify-center space-x-2 uppercase text-xs tracking-wider transition-colors shadow-md shadow-amber-600/10 cursor-pointer"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
