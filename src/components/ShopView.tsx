/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  Star, 
  ArrowLeft, 
  Heart, 
  ShoppingCart, 
  Truck, 
  ShieldCheck, 
  Check, 
  ChevronRight, 
  Plus, 
  Minus, 
  Gift, 
  ArrowRight,
  Info
} from "lucide-react";
import { products } from "../data";
import { Product } from "../types";
import { useCurrency } from "./CurrencyContext";

interface ShopViewProps {
  selectedId: string | null;
  setSelectedId: (id: string | null) => void;
  onAddToCart: (product: Product, variant?: string, quantity?: number) => void;
  openCart: () => void;
}

export default function ShopView({
  selectedId,
  setSelectedId,
  onAddToCart,
  openCart,
}: ShopViewProps) {
  const { formatPrice } = useCurrency();

  // Shop Landing View State
  const [categoryFilter, setCategoryFilter] = useState<string>("All");
  const [sortBy, setSortBy] = useState<string>("featured");
  const [discountEmail, setDiscountEmail] = useState("");
  const [discountSubmitted, setDiscountSubmitted] = useState(false);

  // Product Page State
  const [selectedVariant, setSelectedVariant] = useState<string>("");
  const [selectedSecondVariant, setSelectedSecondVariant] = useState<string>("");
  const [quantity, setQuantity] = useState<number>(1);
  const [activeTab, setActiveTab] = useState<"details" | "shipping" | "impact">("details");
  const [activeImage, setActiveImage] = useState<string>("");
  const [showCartNotification, setShowCartNotification] = useState(false);

  // Handle newsletter discount
  const handleDiscountSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (discountEmail) {
      setDiscountSubmitted(true);
      setDiscountEmail("");
      setTimeout(() => setDiscountSubmitted(false), 5000);
    }
  };

  // Find currently selected product
  const product = products.find((p) => p.id === selectedId);

  // Reset states when product changes
  React.useEffect(() => {
    if (product) {
      setActiveImage(product.image);
      setQuantity(1);
      setActiveTab("details");
      
      // Select first option for variants by default
      if (product.variants && product.variants.length > 0) {
        setSelectedVariant(product.variants[0].options[0]);
        if (product.variants.length > 1) {
          setSelectedSecondVariant(product.variants[1].options[0]);
        } else {
          setSelectedSecondVariant("");
        }
      } else {
        setSelectedVariant("");
        setSelectedSecondVariant("");
      }
    }
  }, [selectedId, product]);

  // Filtering and sorting products
  const filteredProducts = products.filter((p) => {
    if (categoryFilter === "All") return true;
    if (categoryFilter === "Best sellers") return p.tags.includes("Best seller");
    return p.category === categoryFilter;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === "price-low-high") return a.priceNad - b.priceNad;
    if (sortBy === "price-high-low") return b.priceNad - a.priceNad;
    if (sortBy === "rating") return b.rating - a.rating;
    return 0; // Featured
  });

  // Handle add to cart from detail page
  const handleAddToCartSubmit = (p: Product, isBuyNow = false) => {
    let finalVariant = "";
    if (selectedVariant) {
      finalVariant = `${p.variants?.[0].name}: ${selectedVariant}`;
      if (selectedSecondVariant && p.variants?.[1]) {
        finalVariant += `, ${p.variants[1].name}: ${selectedSecondVariant}`;
      }
    }
    
    onAddToCart(p, finalVariant || undefined, quantity);
    
    if (isBuyNow) {
      openCart();
    } else {
      setShowCartNotification(true);
      setTimeout(() => setShowCartNotification(false), 3500);
    }
  };

  // Render Product Detail View
  if (product) {
    const relatedProducts = products
      .filter((p) => p.category === product.category && p.id !== product.id)
      .slice(0, 3);

    return (
      <div id="shop-detail-page" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12 animate-in fade-in duration-300">
        
        {/* Breadcrumbs & Back */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-brand-charcoal/10 pb-6">
          <button
            onClick={() => setSelectedId(null)}
            className="flex items-center space-x-2 text-brand-charcoal/60 hover:text-brand-terracotta font-bold text-[10px] uppercase tracking-[0.2em] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Store</span>
          </button>
          
          <div className="flex items-center space-x-2 text-[10px] uppercase tracking-wider text-brand-charcoal/40 font-sans">
            <span className="hover:text-brand-terracotta cursor-pointer" onClick={() => setSelectedId(null)}>Store</span>
            <ChevronRight className="w-3 h-3" />
            <span className="hover:text-brand-terracotta cursor-pointer" onClick={() => { setCategoryFilter(product.category); setSelectedId(null); }}>{product.category}</span>
            <ChevronRight className="w-3 h-3" />
            <span className="text-brand-charcoal/70 font-semibold truncate max-w-[200px]">{product.title}</span>
          </div>
        </div>

        {/* Floating Cart Notification */}
        {showCartNotification && (
          <div className="fixed bottom-6 right-6 z-50 max-w-md bg-brand-charcoal text-white p-4 shadow-2xl border border-brand-terracotta animate-in slide-in-from-bottom duration-300 flex items-center justify-between gap-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 border border-white/10 shrink-0 overflow-hidden">
                <img src={product.image} alt={product.title} className="w-full h-full object-cover" />
              </div>
              <div>
                <h5 className="font-serif text-xs font-bold leading-tight">Added to Cart!</h5>
                <p className="text-[10px] text-white/70 mt-0.5 line-clamp-1">{product.title}</p>
              </div>
            </div>
            <button 
              onClick={openCart}
              className="bg-brand-terracotta text-white hover:bg-brand-cream hover:text-brand-charcoal text-[9px] font-bold uppercase tracking-wider px-4 py-2.5 transition-all"
            >
              View Cart
            </button>
          </div>
        )}

        {/* Two Column details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column: Image Gallery */}
          <div className="lg:col-span-6 space-y-4">
            <div className="h-96 sm:h-[480px] w-full overflow-hidden border border-brand-charcoal/10 bg-brand-cream/10 relative">
              <img
                src={activeImage || product.image}
                alt={product.title}
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-102"
                referrerPolicy="no-referrer"
              />
              {product.compareAtPriceNad && (
                <span className="absolute top-4 left-4 bg-brand-terracotta text-white text-[9px] font-bold uppercase tracking-widest px-2.5 py-1.5">
                  Save {Math.round(((product.compareAtPriceNad - product.priceNad) / product.compareAtPriceNad) * 100)}%
                </span>
              )}
            </div>
            
            {/* Gallery Thumbnails */}
            {product.gallery.length > 1 && (
              <div className="flex gap-4 overflow-x-auto pb-2">
                {product.gallery.map((imgUrl, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImage(imgUrl)}
                    className={`w-20 h-20 border shrink-0 overflow-hidden transition-all ${
                      (activeImage === imgUrl) ? "border-brand-terracotta scale-95" : "border-brand-charcoal/10 hover:border-brand-charcoal/40"
                    }`}
                  >
                    <img src={imgUrl} alt={`${product.title} thumbnail ${idx}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Buying parameters */}
          <div className="lg:col-span-6 space-y-8 flex flex-col justify-between">
            <div className="space-y-6">
              {/* Category, Trust, Title */}
              <div className="space-y-2">
                <div className="flex items-center space-x-3 text-xs">
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-terracotta">
                    {product.category}
                  </span>
                  <span className="text-brand-charcoal/20">&bull;</span>
                  <span className="flex items-center text-xs text-brand-charcoal/50">
                    <Star className="w-3.5 h-3.5 fill-current text-amber-500 mr-1 shrink-0" />
                    <span className="font-bold text-brand-charcoal">{product.rating}</span>
                    <span className="ml-1">({product.reviewsCount} reviews)</span>
                  </span>
                </div>

                <h1 className="font-serif text-3xl sm:text-4xl font-bold text-brand-charcoal leading-tight">
                  {product.title}
                </h1>
              </div>

              {/* Price Row */}
              <div className="flex items-baseline space-x-3 pb-6 border-b border-brand-charcoal/10">
                <span className="font-mono text-3xl font-bold text-brand-terracotta">
                  {formatPrice(product.priceNad)}
                </span>
                {product.compareAtPriceNad && (
                  <span className="font-mono text-lg text-brand-charcoal/40 line-through">
                    {formatPrice(product.compareAtPriceNad)}
                  </span>
                )}
                <span className="text-[10px] uppercase tracking-wider text-brand-charcoal/50 ml-2 font-sans font-medium">
                  &bull; Shipped worldwide from Opuwo
                </span>
              </div>

              {/* Short Story snippet */}
              <p className="text-brand-charcoal/70 text-xs sm:text-sm leading-relaxed font-sans italic border-l-2 border-brand-terracotta pl-4">
                {product.shortDescription}
              </p>

              {/* Variant Selectors */}
              {product.variants && product.variants.length > 0 && (
                <div className="space-y-4 pt-4">
                  {/* First Variant */}
                  <div className="space-y-2">
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-brand-charcoal/60">
                      Select {product.variants[0].name}:
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {product.variants[0].options.map((opt) => (
                        <button
                          key={opt}
                          onClick={() => setSelectedVariant(opt)}
                          className={`px-4 py-2 text-[10px] font-bold uppercase tracking-wider transition-all border ${
                            selectedVariant === opt
                              ? "bg-brand-charcoal text-white border-brand-charcoal"
                              : "border-brand-charcoal/10 text-brand-charcoal hover:border-brand-charcoal/35"
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Second Variant if any */}
                  {product.variants.length > 1 && product.variants[1] && (
                    <div className="space-y-2">
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-brand-charcoal/60">
                        Select {product.variants[1].name}:
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {product.variants[1].options.map((opt) => (
                          <button
                            key={opt}
                            onClick={() => setSelectedSecondVariant(opt)}
                            className={`px-4 py-2 text-[10px] font-bold uppercase tracking-wider transition-all border ${
                              selectedSecondVariant === opt
                                ? "bg-brand-charcoal text-white border-brand-charcoal"
                                : "border-brand-charcoal/10 text-brand-charcoal hover:border-brand-charcoal/35"
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Quantity Selector */}
              <div className="space-y-2 pt-4">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-brand-charcoal/60">
                  Quantity:
                </span>
                <div className="flex items-center space-x-1">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-3 border border-brand-charcoal/10 hover:border-brand-charcoal hover:bg-brand-cream/10 transition-colors"
                  >
                    <Minus className="w-3.5 h-3.5 text-brand-charcoal" />
                  </button>
                  <span className="font-mono text-sm font-bold text-brand-charcoal px-6 py-2 border-y border-brand-charcoal/10 h-[40px] flex items-center justify-center min-w-[50px]">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(Math.min(product.stockQuantity, quantity + 1))}
                    className="p-3 border border-brand-charcoal/10 hover:border-brand-charcoal hover:bg-brand-cream/10 transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5 text-brand-charcoal" />
                  </button>
                  <span className="text-[10px] text-brand-charcoal/40 font-medium ml-3 uppercase tracking-wider">
                    ({product.stockQuantity} items in stock)
                  </span>
                </div>
              </div>
            </div>

            {/* Buying Action Buttons */}
            <div className="pt-8 space-y-4 border-t border-brand-charcoal/10 mt-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  onClick={() => handleAddToCartSubmit(product, false)}
                  className="flex items-center justify-center space-x-2 border border-brand-charcoal bg-brand-charcoal text-white px-8 py-4.5 text-[11px] font-bold uppercase tracking-widest hover:bg-brand-terracotta hover:border-brand-terracotta transition-all cursor-pointer"
                >
                  <ShoppingCart className="w-4 h-4 shrink-0" />
                  <span>Add to Unified Cart</span>
                </button>
                <button
                  onClick={() => handleAddToCartSubmit(product, true)}
                  className="flex items-center justify-center space-x-2 border border-brand-terracotta bg-brand-terracotta hover:bg-brand-cream text-white hover:text-brand-charcoal px-8 py-4.5 text-[11px] font-bold uppercase tracking-widest hover:border-brand-charcoal transition-all cursor-pointer"
                >
                  <span>Buy Now</span>
                </button>
              </div>

              {/* Guarantees Strip */}
              <div className="grid grid-cols-3 gap-4 pt-4 text-center">
                <div className="flex flex-col items-center gap-1">
                  <Truck className="w-4 h-4 text-brand-terracotta shrink-0" />
                  <span className="text-[9px] font-bold text-brand-charcoal uppercase tracking-wider">Worldwide Shipping</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <ShieldCheck className="w-4 h-4 text-brand-terracotta shrink-0" />
                  <span className="text-[9px] font-bold text-brand-charcoal uppercase tracking-wider">Secure Checkout</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <Gift className="w-4 h-4 text-brand-terracotta shrink-0" />
                  <span className="text-[9px] font-bold text-brand-charcoal uppercase tracking-wider">Ethical Craft</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabbed product story, materials & shipping info */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-10 border-t border-brand-charcoal/10">
          <div className="lg:col-span-8 space-y-8">
            {/* Tab Headers */}
            <div className="flex border-b border-brand-charcoal/10">
              {(["details", "shipping", "impact"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`py-3 px-6 text-[11px] font-bold uppercase tracking-widest border-b-2 transition-all cursor-pointer ${
                    activeTab === tab
                      ? "border-brand-terracotta text-brand-terracotta font-bold"
                      : "border-transparent text-brand-charcoal/50 hover:text-brand-charcoal"
                  }`}
                >
                  {tab === "details" ? "Product Details" : tab === "shipping" ? "Shipping & Returns" : "Social Impact"}
                </button>
              ))}
            </div>

            {/* Tab Body */}
            <div className="bg-brand-cream/15 p-6 border border-brand-charcoal/5 min-h-[160px]">
              {activeTab === "details" && (
                <div className="space-y-4 text-xs sm:text-sm text-brand-charcoal/70 leading-relaxed font-sans">
                  <p className="whitespace-pre-line">{product.longDescription}</p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-brand-charcoal/5">
                    <div>
                      <h4 className="font-serif font-bold text-brand-charcoal text-xs mb-2">Materials & Composition</h4>
                      <ul className="list-disc pl-4 space-y-1">
                        {product.materials.map((mat, i) => (
                          <li key={i}>{mat}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-serif font-bold text-brand-charcoal text-xs mb-2">Care & Handling</h4>
                      <p>{product.careInstructions}</p>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "shipping" && (
                <div className="space-y-4 text-xs sm:text-sm text-brand-charcoal/70 leading-relaxed font-sans">
                  <p>
                    All Kunene Trails orders are packed by hand with eco-conscious materials and dispatched from our local operations center in Opuwo, Namibia.
                  </p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 text-center">
                    <div className="p-4 border border-brand-charcoal/10">
                      <span className="block text-[10px] font-bold text-brand-terracotta uppercase tracking-wider mb-1">Local (Namibia)</span>
                      <span className="block text-xs font-semibold text-brand-charcoal">3 - 5 Business Days</span>
                      <span className="block text-[9px] text-brand-charcoal/50 mt-1">Flat Rate: N$ 80</span>
                    </div>
                    <div className="p-4 border border-brand-charcoal/10">
                      <span className="block text-[10px] font-bold text-brand-terracotta uppercase tracking-wider mb-1">Regional (SADC)</span>
                      <span className="block text-xs font-semibold text-brand-charcoal">5 - 10 Business Days</span>
                      <span className="block text-[9px] text-brand-charcoal/50 mt-1">Flat Rate: N$ 180</span>
                    </div>
                    <div className="p-4 border border-brand-charcoal/10">
                      <span className="block text-[10px] font-bold text-brand-terracotta uppercase tracking-wider mb-1">International</span>
                      <span className="block text-xs font-semibold text-brand-charcoal">7 - 14 Business Days</span>
                      <span className="block text-[9px] text-brand-charcoal/50 mt-1">Flat Rate: N$ 340</span>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-2.5 pt-3 text-xs text-brand-charcoal/50">
                    <Info className="w-4 h-4 text-brand-terracotta shrink-0 mt-0.5" />
                    <p>International shipping features fully tracked air-freight parcel logistics. Custom duties or imports levied by recipient countries are the sole responsibility of the customer.</p>
                  </div>
                </div>
              )}

              {activeTab === "impact" && (
                <div className="space-y-4 text-xs sm:text-sm text-brand-charcoal/70 leading-relaxed font-sans">
                  <p>
                    Kunene Trails was built to provide a sustainable, transparent economy for northern Namibian craftsmen. When you purchase cultural items like Otjize, woven anklets, or traditional woodcarvings, you are participating in fair-trade commerce.
                  </p>
                  <p>
                    <strong>100% of the crafting and labor fee</strong> goes directly back to the original artisans in Opuwo, Purros, or Epupa, providing a critical stream of stable cash flow to herder communities during long Kaokoland droughts.
                  </p>
                  <p className="font-semibold text-brand-terracotta">
                    Your purchase preserves ancient heritage, promotes artistic pride among local youth, and funds educational textbooks.
                  </p>
                </div>
              )}
            </div>

            {/* Maker / Artisan Story Profile */}
            <div className="bg-brand-sand/50 p-8 border border-brand-charcoal/10 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-3 text-center md:text-left">
                <div className="w-24 h-24 rounded-full bg-brand-terracotta overflow-hidden mx-auto md:mx-0 border-2 border-brand-charcoal/10">
                  <img
                    src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150"
                    alt="Artisan Storyteller"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="md:col-span-9 space-y-3">
                <span className="text-[9px] font-bold uppercase tracking-widest text-brand-terracotta bg-brand-cream px-2 py-1 border border-brand-charcoal/15 inline-block">
                  Artisan Spotlights
                </span>
                <h4 className="font-serif text-xl font-bold text-brand-charcoal">The Opuwo Women's Craft Cooperative</h4>
                <p className="text-xs text-brand-charcoal/70 leading-relaxed font-sans">
                  &ldquo;{product.makerStory}&rdquo;
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Policies and security badges */}
          <div className="lg:col-span-4 space-y-6">
            <div className="p-6 bg-brand-cream/20 border border-brand-charcoal/10 space-y-4">
              <h4 className="font-serif font-bold text-brand-charcoal text-sm">Secure Purchase Policy</h4>
              <p className="text-xs text-brand-charcoal/60 leading-relaxed">
                We accept major international credit cards, mobile wallets, and PayPal. Every transaction is encrypted with TLS standards.
              </p>
              <hr className="border-brand-charcoal/10" />
              <h4 className="font-serif font-bold text-brand-charcoal text-sm">Satisfaction Guarantee</h4>
              <p className="text-xs text-brand-charcoal/60 leading-relaxed">
                If your physical product is damaged during shipping, we offer a 100% full refund or free replacement within 30 days. No stress.
              </p>
            </div>
          </div>
        </div>

        {/* Related / Recommended products */}
        {relatedProducts.length > 0 && (
          <div className="space-y-8 pt-10 border-t border-brand-charcoal/10">
            <h2 className="font-serif text-2xl font-bold text-brand-charcoal">
              Related <span className="italic font-normal text-brand-terracotta">Kunene Treasures</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              {relatedProducts.map((p) => (
                <div
                  key={p.id}
                  onClick={() => { setSelectedId(p.id); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                  className="group cursor-pointer bg-white border border-brand-charcoal/10 hover:border-brand-terracotta transition-all p-4 space-y-4 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="aspect-square w-full overflow-hidden border border-brand-charcoal/5 relative">
                      <img
                        src={p.image}
                        alt={p.title}
                        className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div>
                      <span className="text-[9px] font-bold text-brand-terracotta uppercase tracking-wider">{p.category}</span>
                      <h3 className="font-serif font-bold text-brand-charcoal text-sm group-hover:text-brand-terracotta transition-colors line-clamp-1 mt-1">
                        {p.title}
                      </h3>
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-brand-charcoal/5 mt-auto">
                    <span className="font-mono text-xs font-bold text-brand-terracotta">{formatPrice(p.priceNad)}</span>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-brand-charcoal/40 group-hover:text-brand-terracotta transition-colors flex items-center">
                      <span>View</span>
                      <ArrowRight className="w-3.5 h-3.5 ml-1 transform group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  // Render Product Catalogue / Store Landing
  return (
    <div id="shop-landing-page" className="space-y-16 pb-16 animate-in fade-in duration-300">
      
      {/* Editorial Rich Hero */}
      <section className="bg-brand-cream/30 border-b border-brand-charcoal/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-3">
              <div className="h-[1.5px] w-12 bg-brand-terracotta" />
              <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-brand-terracotta">
                Ethical Kunene Store
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-serif font-light leading-none text-brand-charcoal">
              Bring Kunene Home <br />
              <span className="font-bold italic text-brand-terracotta">Ethically Sourced</span>
            </h1>

            <p className="max-w-xl text-sm sm:text-base text-brand-charcoal/70 leading-relaxed font-sans">
              Authentic Himba otjize, master jewellery, organic home crafts, and branded self-drive overlander apparel. 100% of crafting labor proceeds are returned directly to northern Namibian artisan families in Opuwo and Purros.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href="#catalogue-section"
                className="border border-brand-charcoal bg-brand-charcoal text-white px-8 py-3.5 text-[10px] font-bold uppercase tracking-widest hover:bg-brand-terracotta hover:border-brand-terracotta transition-all"
              >
                Shop All Products
              </a>
              <div className="flex items-center gap-2 text-xs font-semibold text-brand-charcoal/60 px-4 py-3">
                <Truck className="w-4 h-4 text-brand-terracotta shrink-0" />
                <span>Tracked Worldwide Shipping</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="aspect-square max-w-sm mx-auto overflow-hidden border border-brand-charcoal/10 bg-white p-4 shadow-xl rotate-1">
              <img
                src="https://picsum.photos/seed/shophero/600/600"
                alt="Kunene Artisans"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="mt-4 text-center">
                <span className="block font-serif italic text-xs text-brand-charcoal">Handcrafting legacy of Kaokoland</span>
              </div>
            </div>
            
            <div className="absolute -bottom-6 -left-6 w-32 h-32 border border-brand-charcoal/5 rounded-full pointer-events-none" />
            <div className="absolute -top-6 -right-6 w-20 h-20 border border-brand-terracotta/20 rounded-full pointer-events-none" />
          </div>

        </div>
      </section>

      {/* Category Grid Quick Tiles */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center space-y-2">
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-brand-terracotta">Browse Categories</span>
          <h2 className="font-serif text-2xl sm:text-3xl font-light text-brand-charcoal">Curated <span className="italic font-normal">Kunene Collections</span></h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {[
            { name: "Otjize & Body Care", icon: SparkleIcon, seed: "bodycare" },
            { name: "Jewellery & Adornment", icon: SparkleIcon, seed: "jewel" },
            { name: "Crafts & Home", icon: SparkleIcon, seed: "craft" },
            { name: "Apparel (T-shirts)", icon: SparkleIcon, seed: "apparel" },
            { name: "Gift Sets & Bundles", icon: SparkleIcon, seed: "gift" },
            { name: "Best sellers", icon: SparkleIcon, seed: "bestseller" }
          ].map((cat) => (
            <div
              key={cat.name}
              onClick={() => {
                setCategoryFilter(cat.name);
                const elem = document.getElementById("catalogue-section");
                if (elem) elem.scrollIntoView({ behavior: "smooth" });
              }}
              className="group cursor-pointer bg-brand-cream/10 border border-brand-charcoal/10 hover:border-brand-terracotta p-4 text-center space-y-3 transition-all flex flex-col items-center justify-center min-h-[120px]"
            >
              <div className="w-8 h-8 rounded-full bg-brand-terracotta/10 group-hover:bg-brand-terracotta transition-colors flex items-center justify-center text-brand-terracotta group-hover:text-white">
                <Gift className="w-4 h-4 shrink-0" />
              </div>
              <span className="block text-[10px] font-bold text-brand-charcoal uppercase tracking-wider leading-tight">
                {cat.name}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Product Grid & Filters section */}
      <section id="catalogue-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 scroll-mt-24">
        {/* Filter bar */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 border-b border-brand-charcoal/10 pb-6">
          {/* Categories select */}
          <div className="flex flex-wrap gap-2">
            {["All", "Otjize & Body Care", "Jewellery & Adornment", "Crafts & Home", "Apparel (T-shirts)", "Gift Sets & Bundles", "Best sellers"].map((cat) => (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
                className={`px-4 py-2.5 text-[10px] font-bold uppercase tracking-wider transition-all border ${
                  categoryFilter === cat
                    ? "bg-brand-terracotta text-white border-brand-terracotta"
                    : "border-brand-charcoal/10 text-brand-charcoal hover:border-brand-charcoal/40"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Sort selection */}
          <div className="flex items-center space-x-3 shrink-0">
            <span className="text-[10px] font-bold uppercase tracking-wider text-brand-charcoal/40">Sort By:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-white border border-brand-charcoal/15 text-brand-charcoal font-sans text-xs px-3 py-2.5 focus:outline-hidden focus:border-brand-terracotta rounded-none"
            >
              <option value="featured">Featured Treasures</option>
              <option value="price-low-high">Price: Low to High</option>
              <option value="price-high-low">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        {/* Catalog Grid + Sponsored Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Main Product Catalog */}
          <div className="lg:col-span-9 space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {sortedProducts.map((p, index) => {
                const renderProductCard = (
                  <div
                    key={p.id}
                    onClick={() => setSelectedId(p.id)}
                    className="group cursor-pointer bg-white border border-brand-charcoal/10 hover:border-brand-terracotta transition-all flex flex-col justify-between p-4 h-full"
                  >
                    <div className="space-y-4">
                      {/* Product Image */}
                      <div className="aspect-square w-full overflow-hidden bg-brand-cream/5 border border-brand-charcoal/5 relative">
                        <img
                          src={p.image}
                          alt={p.title}
                          className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700"
                          referrerPolicy="no-referrer"
                        />
                        {p.compareAtPriceNad && (
                          <span className="absolute top-3 left-3 bg-brand-terracotta text-white text-[8px] font-bold uppercase tracking-widest px-2 py-1">
                            Sale
                          </span>
                        )}
                        {p.tags.includes("Best seller") && (
                          <span className="absolute top-3 right-3 bg-brand-charcoal text-white text-[8px] font-bold uppercase tracking-widest px-2 py-1">
                            Best Seller
                          </span>
                        )}
                      </div>

                      {/* Rating & Category */}
                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-[9px] uppercase tracking-wider font-bold">
                          <span className="text-brand-terracotta">{p.category}</span>
                          <span className="flex items-center text-brand-charcoal/45">
                            <Star className="w-3 h-3 fill-current text-amber-500 mr-0.5 shrink-0" />
                            <span>{p.rating}</span>
                          </span>
                        </div>
                        
                        {/* Title */}
                        <h3 className="font-serif font-bold text-brand-charcoal text-base group-hover:text-brand-terracotta transition-colors leading-tight line-clamp-2">
                          {p.title}
                        </h3>
                      </div>

                      {/* Snippet */}
                      <p className="text-[11px] text-brand-charcoal/55 leading-relaxed font-sans line-clamp-2">
                        {p.shortDescription}
                      </p>
                    </div>

                    {/* Price & Action */}
                    <div className="border-t border-brand-charcoal/10 pt-4 mt-6 flex items-center justify-between">
                      <div>
                        <span className="block text-[8px] text-brand-charcoal/40 uppercase tracking-wider">Price</span>
                        <div className="flex items-baseline space-x-1.5">
                          <span className="font-mono text-sm font-bold text-brand-terracotta">{formatPrice(p.priceNad)}</span>
                          {p.compareAtPriceNad && (
                            <span className="font-mono text-[10px] text-brand-charcoal/30 line-through">{formatPrice(p.compareAtPriceNad)}</span>
                          )}
                        </div>
                      </div>
                      
                      <span className="text-[10px] font-bold uppercase tracking-wider text-brand-charcoal hover:text-brand-terracotta flex items-center space-x-1 transition-colors">
                        <span>View Details</span>
                        <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform text-brand-terracotta" />
                      </span>
                    </div>
                  </div>
                );

                // Dynamically inject a beautiful native Sponsored Ad card after the second item
                if (index === 1) {
                  return (
                    <React.Fragment key={`ad-wrapper-${p.id}`}>
                      {renderProductCard}
                      
                      {/* Sponsored Ad Card in the grid */}
                      <div className="bg-brand-cream/25 border border-brand-terracotta/20 p-5 flex flex-col justify-between h-full relative group">
                        <div className="absolute top-3 right-3 bg-brand-terracotta/10 border border-brand-terracotta/30 text-brand-terracotta text-[7px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded-xs">
                          Sponsored Ad
                        </div>
                        
                        <div className="space-y-4">
                          <div className="aspect-square w-full overflow-hidden bg-brand-charcoal/5 relative border border-brand-charcoal/10">
                            <img
                              src="https://picsum.photos/seed/safariad/600/600"
                              alt="Sponsored Safari Vehicle"
                              className="w-full h-full object-cover grayscale-20 group-hover:grayscale-0 transition-all duration-700"
                              referrerPolicy="no-referrer"
                            />
                          </div>
                          
                          <div className="space-y-1">
                            <span className="text-[9px] text-brand-terracotta font-bold uppercase tracking-widest block">Adventure Gear</span>
                            <h3 className="font-serif font-bold text-brand-charcoal text-base">Overland Car Hire Namibia</h3>
                            <p className="text-[11px] text-brand-charcoal/60 leading-relaxed font-sans">
                              Equipped Toyota Hilux &amp; Land Cruisers with heavy-duty dual battery systems, rooftop tents, fridge/freezers, and satellite communicators. Clean, tested, adventure-proof.
                            </p>
                          </div>
                        </div>
                        
                        <div className="border-t border-brand-charcoal/10 pt-4 mt-6 flex items-center justify-between">
                          <div>
                            <span className="block text-[8px] text-brand-charcoal/40 uppercase tracking-wider">Starting At</span>
                            <span className="font-mono text-xs font-bold text-brand-charcoal">N$ 1,950 / Day</span>
                          </div>
                          
                          <a
                            href="https://www.google.com/search?q=Namibia+4x4+car+rental"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[9px] font-bold uppercase tracking-wider text-brand-terracotta hover:text-brand-charcoal flex items-center space-x-1"
                          >
                            <span>Rent Now</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>
                    </React.Fragment>
                  );
                }

                // Inject a second sponsored card for a local Eco Lodge after the fifth item
                if (index === 4) {
                  return (
                    <React.Fragment key={`ad-wrapper-${p.id}`}>
                      {renderProductCard}
                      
                      {/* Sponsored Eco Lodge Ad Card */}
                      <div className="bg-brand-cream/25 border border-brand-terracotta/20 p-5 flex flex-col justify-between h-full relative group">
                        <div className="absolute top-3 right-3 bg-brand-terracotta/10 border border-brand-terracotta/30 text-brand-terracotta text-[7px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded-xs">
                          Sponsored Ad
                        </div>
                        
                        <div className="space-y-4">
                          <div className="aspect-square w-full overflow-hidden bg-brand-charcoal/5 relative border border-brand-charcoal/10">
                            <img
                              src="https://picsum.photos/seed/eco-lodge/600/600"
                              alt="Sponsored Eco Lodge"
                              className="w-full h-full object-cover grayscale-20 group-hover:grayscale-0 transition-all duration-700"
                              referrerPolicy="no-referrer"
                            />
                          </div>
                          
                          <div className="space-y-1">
                            <span className="text-[9px] text-brand-terracotta font-bold uppercase tracking-widest block">Eco Stay</span>
                            <h3 className="font-serif font-bold text-brand-charcoal text-base">Okahirongo Elephant Lodge</h3>
                            <p className="text-[11px] text-brand-charcoal/60 leading-relaxed font-sans">
                              Discover luxury in absolute solitude. Located in the Purros Conservancy, our solar-powered chalets overlook the ephemeral Hoarusib riverbed, home to desert-adapted elephants.
                            </p>
                          </div>
                        </div>
                        
                        <div className="border-t border-brand-charcoal/10 pt-4 mt-6 flex items-center justify-between">
                          <div>
                            <span className="block text-[8px] text-brand-charcoal/40 uppercase tracking-wider">All-Inclusive</span>
                            <span className="font-mono text-xs font-bold text-brand-charcoal">Special Rates</span>
                          </div>
                          
                          <a
                            href="https://www.google.com/search?q=Okahirongo+Elephant+Lodge"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[9px] font-bold uppercase tracking-wider text-brand-terracotta hover:text-brand-charcoal flex items-center space-x-1"
                          >
                            <span>Book Stay</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>
                    </React.Fragment>
                  );
                }

                return renderProductCard;
              })}
            </div>

            {sortedProducts.length === 0 && (
              <div className="py-16 text-center space-y-3 border border-dashed border-brand-charcoal/10 bg-brand-cream/5">
                <span className="text-brand-terracotta font-serif text-lg italic">No treasures found</span>
                <p className="text-xs text-brand-charcoal/50 max-w-sm mx-auto font-sans">
                  We couldn't find any products matching your specific selection. Try clearing your filters or viewing another collection.
                </p>
                <button
                  onClick={() => setCategoryFilter("All")}
                  className="mt-4 border border-brand-charcoal text-brand-charcoal px-6 py-2.5 text-[10px] font-bold uppercase tracking-widest hover:bg-brand-charcoal hover:text-white transition-all cursor-pointer"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>

          {/* Right Column Ads & Sponsored Placements Sidebar */}
          <div className="lg:col-span-3 space-y-6">
            
            {/* Elegant Header */}
            <div className="border-b border-brand-charcoal/10 pb-2.5 flex items-center justify-between">
              <h4 className="text-[10px] font-bold uppercase tracking-widest text-brand-charcoal/60">
                Partner Services
              </h4>
              <span className="text-[8px] text-brand-charcoal/30 font-bold uppercase tracking-wider">Advertisements</span>
            </div>

            {/* Ad 1: Satellite Phone Hire */}
            <div className="bg-white border border-brand-charcoal/10 p-4 space-y-3 relative group">
              <span className="absolute top-2.5 right-2.5 text-[7px] text-brand-charcoal/40 font-bold uppercase tracking-wider bg-brand-cream px-1.5 py-0.5 border border-brand-charcoal/5">AD</span>
              <div className="aspect-video w-full overflow-hidden bg-brand-cream">
                <img
                  src="https://picsum.photos/seed/satphone/400/225"
                  alt="Satellite Phone Ad"
                  className="w-full h-full object-cover group-hover:scale-101 transition-transform"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="space-y-1">
                <h5 className="font-serif font-bold text-xs text-brand-charcoal">Satellite Comms Rental</h5>
                <p className="text-[10px] text-brand-charcoal/60 leading-relaxed">
                  No mobile coverage in Marienfluss or Hartmann valleys. Rent high-reliability Garmin inReach or Iridium satellite phones.
                </p>
              </div>
              <a
                href="https://www.google.com/search?q=Namibia+satellite+phone+rental"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-center bg-brand-charcoal hover:bg-brand-terracotta text-white font-bold text-[9px] uppercase tracking-wider py-2 transition-all"
              >
                Inquire &amp; Book
              </a>
            </div>

            {/* Ad 2: Custom Safari Outfitter */}
            <div className="bg-white border border-brand-charcoal/10 p-4 space-y-3 relative group">
              <span className="absolute top-2.5 right-2.5 text-[7px] text-brand-charcoal/40 font-bold uppercase tracking-wider bg-brand-cream px-1.5 py-0.5 border border-brand-charcoal/5">AD</span>
              <div className="aspect-video w-full overflow-hidden bg-brand-cream">
                <img
                  src="https://picsum.photos/seed/campgear/400/225"
                  alt="Camping Gear Ad"
                  className="w-full h-full object-cover group-hover:scale-101 transition-transform"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="space-y-1">
                <h5 className="font-serif font-bold text-xs text-brand-charcoal">Kaokoland Campsite Guide</h5>
                <p className="text-[10px] text-brand-charcoal/60 leading-relaxed">
                  Get high-resolution map booklets of all community-managed campgrounds in northern Kunene. Perfect companion guide.
                </p>
              </div>
              <a
                href="https://www.google.com/search?q=Kaokoland+community+campsites"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-center border border-brand-charcoal/20 text-brand-charcoal hover:border-brand-terracotta hover:text-brand-terracotta font-bold text-[9px] uppercase tracking-wider py-2 transition-all"
              >
                Download Booklet
              </a>
            </div>

            {/* Ad Placeholder 1 */}
            <div className="border border-dashed border-brand-charcoal/25 bg-brand-cream/5 p-6 text-center space-y-2">
              <span className="text-[8px] bg-brand-charcoal/10 text-brand-charcoal px-2 py-0.5 uppercase tracking-widest font-bold">Sponsored Ad Space</span>
              <h5 className="font-serif italic text-xs text-brand-charcoal/80">Advertise With Us</h5>
              <p className="text-[10px] text-brand-charcoal/50 leading-normal">
                Promote your Kaokoland lodge, custom overland tours, or 4x4 workshop to over 10,000 monthly overlanders.
              </p>
              <a
                href="mailto:partnerships@kunenetrails.com?subject=Advertise%20on%20Kunene%20Trails"
                className="inline-block text-[9px] font-bold text-brand-terracotta underline uppercase tracking-wider pt-1 hover:text-brand-charcoal"
              >
                Enquire Now
              </a>
            </div>

            {/* Ad Placeholder 2 (Banner size) */}
            <div className="bg-brand-charcoal text-brand-cream p-4 text-center space-y-2 border border-brand-charcoal/10">
              <span className="text-[7px] border border-brand-cream/30 text-brand-cream/60 px-1 py-0.5 uppercase tracking-widest font-bold">Ad network banner</span>
              <div className="py-6 border border-brand-cream/10 bg-white/5 space-y-1">
                <p className="font-mono text-[9px] uppercase tracking-widest text-brand-terracotta">YOUR SPONSORED BANNER HERE</p>
                <p className="text-[8px] text-brand-cream/40">728 x 90 Responsive Placement</p>
              </div>
              <p className="text-[9px] text-brand-cream/60 leading-tight">
                Direct community fund supporting education &amp; water access in Kaokoland.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* Social Impact / Ethical Pillar section */}
      <section className="bg-brand-cream/15 border-y border-brand-charcoal/10 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center space-y-3 max-w-xl mx-auto">
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-brand-terracotta">Support Communities</span>
            <h2 className="font-serif text-3xl font-light text-brand-charcoal">Your Purchase Supports <span className="italic font-normal">Kunene Communities</span></h2>
            <div className="w-12 h-[1px] bg-brand-terracotta mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 border border-brand-charcoal/5 space-y-4">
              <div className="w-10 h-10 rounded-full bg-brand-terracotta/10 flex items-center justify-center text-brand-terracotta">
                <Check className="w-5 h-5" />
              </div>
              <h3 className="font-serif font-bold text-brand-charcoal text-lg">Fair Income</h3>
              <p className="text-xs text-brand-charcoal/60 leading-relaxed font-sans">
                100% of the crafting labor fees go directly to Himba craftsmen and women, bypassing exploitative brokers and intermediaries.
              </p>
            </div>
            <div className="bg-white p-8 border border-brand-charcoal/5 space-y-4">
              <div className="w-10 h-10 rounded-full bg-brand-terracotta/10 flex items-center justify-center text-brand-terracotta">
                <Check className="w-5 h-5" />
              </div>
              <h3 className="font-serif font-bold text-brand-charcoal text-lg">Authentic Products</h3>
              <p className="text-xs text-brand-charcoal/60 leading-relaxed font-sans">
                Each product is handcrafted in Kaokoland villages using natural local materials, keeping ancient ancestral skills alive.
              </p>
            </div>
            <div className="bg-white p-8 border border-brand-charcoal/5 space-y-4">
              <div className="w-10 h-10 rounded-full bg-brand-terracotta/10 flex items-center justify-center text-brand-terracotta">
                <Check className="w-5 h-5" />
              </div>
              <h3 className="font-serif font-bold text-brand-charcoal text-lg">Global Shipping</h3>
              <p className="text-xs text-brand-charcoal/60 leading-relaxed font-sans">
                We provide eco-conscious packaging and robust tracked air shipping directly from northern Namibia to your global address.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Newsletter Promo Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative border border-brand-charcoal/10 bg-brand-charcoal text-white py-12 px-6 sm:px-12 text-center space-y-5 overflow-hidden">
          <div className="absolute inset-0 z-0 opacity-10 bg-cover bg-center" style={{ backgroundImage: `url(https://picsum.photos/seed/shopnewsletter/1200/400)` }} />
          
          <div className="relative z-10 max-w-lg mx-auto space-y-4">
            <span className="bg-brand-terracotta/25 border border-brand-terracotta/50 text-brand-terracotta px-3 py-0.5 text-[9px] font-bold uppercase tracking-[0.25em] mx-auto inline-block">
              Exclusive Offer
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl font-light italic text-brand-cream">
              Get <span className="not-italic font-bold text-white">10% Off</span> Your First Order
            </h2>
            <p className="text-xs text-brand-cream/70 leading-relaxed font-sans">
              Sign up for our newsletter to receive community updates, overlander safety tips, and a 10% discount coupon code for physical craft goods.
            </p>

            {discountSubmitted ? (
              <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 flex items-start space-x-3 text-left">
                <Check className="w-4 h-4 text-brand-terracotta shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-serif font-bold text-white text-xs">Discount Dispatched!</h4>
                  <p className="text-white/70 text-[10px] mt-0.5">
                    Check your email inbox for coupon code **MOROKUNENE10** for your 10% shop savings.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleDiscountSubmit} className="flex flex-col sm:flex-row items-center justify-center gap-2 pt-2">
                <input
                  type="email"
                  required
                  placeholder="Enter your email"
                  value={discountEmail}
                  onChange={(e) => setDiscountEmail(e.target.value)}
                  className="w-full bg-white/10 border border-white/20 focus:border-white/50 focus:bg-white/20 py-3 px-4 text-xs focus:outline-hidden placeholder:text-white/40 text-white rounded-none"
                />
                <button
                  type="submit"
                  className="w-full sm:w-auto shrink-0 bg-brand-terracotta text-white hover:bg-brand-cream hover:text-brand-charcoal font-bold px-6 py-3 text-xs uppercase tracking-widest transition-all cursor-pointer rounded-none"
                >
                  Get Coupon
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

    </div>
  );
}

// Sparkle helper icon component
function SparkleIcon() {
  return <div className="w-1.5 h-1.5 bg-brand-terracotta rounded-full shrink-0" />;
}
