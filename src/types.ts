/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum DifficultyLevel {
  EASY = "Easy (2WD Friendly)",
  MODERATE = "Moderate (High Clearance)",
  ADVANCED = "Advanced (4x4 Required)",
}

export interface Experience {
  id: string;
  title: string;
  slug: string;
  shortDescription: string;
  longDescription: string;
  category: "Village Visit" | "Cultural Walk" | "Craft Workshop" | "Storytelling" | "Expedition";
  duration: string;
  priceNad: number;
  maxGroupSize: number;
  rating: number;
  reviewsCount: number;
  image: string;
  gallery: string[];
  whatsIncluded: string[];
  whatsNotIncluded: string[];
  responsibleNotes: string[];
  location: string;
  languages: string[];
  guideProfile: {
    name: string;
    avatar: string;
    bio: string;
  };
}

export interface SelfDriveRoute {
  id: string;
  title: string;
  slug: string;
  shortDescription: string;
  longDescription: string;
  distanceKm: number;
  durationDays: number;
  difficulty: DifficultyLevel;
  priceNad: number;
  rating: number;
  reviewsCount: number;
  image: string;
  mapPreviewImage: string;
  whatsYouGet: string[];
  dayByDayOverview: {
    day: number;
    title: string;
    description: string;
    distance: string;
    accommodationSuggestion: string;
  }[];
  practicalTips: string[];
  gpxFileName: string;
  pdfFileName: string;
  googleMapsLayerUrl: string;
}

export interface Accommodation {
  id: string;
  name: string;
  slug: string;
  type: "Lodge" | "Campsite" | "Guesthouse" | "Eco-Lodge" | "Community-Run";
  location: string;
  shortDescription: string;
  longDescription: string;
  priceNadRange: string;
  rating: number;
  reviewsCount: number;
  image: string;
  gallery: string[];
  facilities: string[];
  is4x4Required: boolean;
  contactEmail: string;
  websiteUrl?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  image: string;
  author: string;
  publishDate: string;
  category: "Safety" | "Culture" | "Guides" | "Seasons" | "Wildlife";
  readTime: string;
  linkedExperienceId?: string;
  linkedRouteId?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  country: string;
  rating: number;
  text: string;
  avatar: string;
  tripType: string;
}

export interface CartItem {
  cartId: string; // Unique ID for cart item
  productId: string; // Refers to Experience.id, SelfDriveRoute.id, or Product.id
  productType: "experience" | "route" | "product";
  title: string;
  priceNad: number;
  image: string;
  quantity: number;
  // Specific properties
  date?: string; // For experiences
  guests?: number; // For experiences (affects pricing if multi-guest)
  selectedVariant?: string; // e.g., "Size: M", "100g Jar"
}

export interface BookingEnquiry {
  id: string;
  name: string;
  email: string;
  whatsapp: string;
  subject: string;
  message: string;
  accommodationId?: string;
  accommodationName?: string;
  createdAt: string;
}

export interface NewsletterSubscriber {
  email: string;
  createdAt: string;
}

export interface Order {
  orderId: string;
  customerName: string;
  customerEmail: string;
  customerWhatsapp: string;
  customerCountry: string;
  items: CartItem[];
  totalPriceNad: number;
  purchaseDate: string;
  paymentStatus: string;
}

export interface Product {
  id: string;
  title: string;
  slug: string;
  category: "Otjize & Body Care" | "Jewellery & Adornment" | "Crafts & Home" | "Apparel (T-shirts)" | "Gift Sets & Bundles";
  priceNad: number;
  compareAtPriceNad?: number;
  image: string;
  gallery: string[];
  shortDescription: string;
  longDescription: string;
  variants?: {
    name: string; // e.g. "Size"
    options: string[]; // e.g. ["S", "M", "L"]
  }[];
  stockQuantity: number;
  isDigital: boolean;
  shipsFrom: string;
  shippingClass: "Local" | "Regional" | "International";
  makerStory: string;
  materials: string[];
  careInstructions: string;
  tags: string[];
  rating: number;
  reviewsCount: number;
}
