/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { BookOpen, Calendar, Clock, User, ArrowLeft, ArrowRight, Compass, ShieldAlert, Award, Sparkles, MapPin } from "lucide-react";
import { blogPosts, experiences, selfDriveRoutes, IMAGES } from "../data";
import { BlogPost } from "../types";

interface BlogViewProps {
  setTab: (tab: string, dataId: string | null) => void;
}

export default function BlogView({ setTab }: BlogViewProps) {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>("All");

  // Scroll to top when full post is opened
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [selectedPost]);

  // Categories list
  const categories = ["All", "Wildlife", "Safety", "Culture", "Guides"];

  const filteredPosts = activeCategory === "All"
    ? blogPosts
    : blogPosts.filter(post => post.category === activeCategory);

  // Simple Markdown-to-HTML parser for safety and elegant formatting
  const renderMarkdownContent = (text: string) => {
    return text.split("\n\n").map((paragraph, index) => {
      const trimmed = paragraph.trim();
      
      // Header 3
      if (trimmed.startsWith("### ")) {
        return (
          <h3 key={index} className="font-serif text-lg sm:text-xl font-bold text-brand-charcoal mt-8 mb-4">
            {trimmed.replace("### ", "")}
          </h3>
        );
      }
      
      // Header 2
      if (trimmed.startsWith("## ")) {
        return (
          <h2 key={index} className="font-serif text-xl sm:text-2xl font-bold text-brand-charcoal mt-10 mb-4 border-b border-brand-charcoal/10 pb-2">
            {trimmed.replace("## ", "")}
          </h2>
        );
      }

      // Bullet points
      if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
        const items = trimmed.split(/\n[-*]\s+/);
        return (
          <ul key={index} className="list-disc pl-5 my-4 space-y-2 text-xs sm:text-sm text-brand-charcoal/80 leading-relaxed font-sans">
            {items.map((item, i) => (
              <li key={i}>{item.replace(/^[-*]\s+/, "")}</li>
            ))}
          </ul>
        );
      }

      // Ordered list
      if (/^\d+\.\s+/.test(trimmed)) {
        const items = trimmed.split(/\n\d+\.\s+/);
        return (
          <ol key={index} className="list-decimal pl-5 my-4 space-y-2 text-xs sm:text-sm text-brand-charcoal/80 leading-relaxed font-sans">
            {items.map((item, i) => (
              <li key={i}>{item.replace(/^\d+\.\s+/, "")}</li>
            ))}
          </ol>
        );
      }

      // Blockquotes
      if (trimmed.startsWith("> ")) {
        return (
          <blockquote key={index} className="border-l-4 border-brand-terracotta pl-4 italic my-6 text-xs sm:text-sm text-brand-charcoal/70 bg-brand-cream/30 py-2 font-serif">
            {trimmed.replace(/^>\s+/, "")}
          </blockquote>
        );
      }

      // Horizontal Rule / Custom block
      if (trimmed === "---") {
        return <hr key={index} className="border-t border-brand-charcoal/10 my-8" />;
      }

      // Inline strong/em replacement helper
      const formatInlineText = (txt: string) => {
        // Simple bold replacements (**text**)
        const boldParts = txt.split(/\*\*(.*?)\*\*/g);
        return boldParts.map((part, partIdx) => {
          if (partIdx % 2 === 1) {
            return <strong key={partIdx} className="font-bold text-brand-charcoal">{part}</strong>;
          }
          // Simple italic replacements (*text*)
          const italicParts = part.split(/\*(.*?)\*/g);
          return italicParts.map((subPart, subPartIdx) => {
            if (subPartIdx % 2 === 1) {
              return <em key={subPartIdx} className="italic">{subPart}</em>;
            }
            return subPart;
          });
        });
      };

      return (
        <p key={index} className="text-xs sm:text-sm text-brand-charcoal/80 leading-relaxed font-sans my-4">
          {formatInlineText(trimmed)}
        </p>
      );
    });
  };

  // Helper to map author name to avatar
  const getAuthorAvatar = (authorName: string) => {
    if (authorName.includes("Uarije")) {
      return "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150";
    }
    if (authorName.includes("Johannes")) {
      return "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150";
    }
    return "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150"; // default team
  };

  return (
    <div id="blog-insights" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-in fade-in duration-300">
      
      {/* 1. Article Reader (Full Post View) */}
      {selectedPost ? (
        <div className="max-w-3xl mx-auto space-y-8 animate-in slide-in-from-bottom-6 duration-300">
          
          {/* Back button */}
          <button
            onClick={() => setSelectedPost(null)}
            className="inline-flex items-center space-x-2 text-brand-charcoal/60 hover:text-brand-terracotta transition-colors text-xs font-bold uppercase tracking-widest cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Insights</span>
          </button>

          {/* Article Header Metadata */}
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              <span className="px-2.5 py-1 text-[9px] font-bold uppercase tracking-widest text-brand-terracotta bg-brand-cream/60 border border-brand-charcoal/5">
                {selectedPost.category}
              </span>
              <span className="inline-flex items-center space-x-1.5 px-2.5 py-1 text-[9px] font-bold uppercase tracking-widest text-brand-charcoal/40 font-mono">
                <Clock className="w-3 h-3" />
                <span>{selectedPost.readTime}</span>
              </span>
            </div>
            
            <h1 className="font-serif text-2xl sm:text-4xl font-light text-brand-charcoal leading-tight">
              {selectedPost.title}
            </h1>

            {/* Author line */}
            <div className="flex items-center space-x-3 pt-2">
              <img
                src={getAuthorAvatar(selectedPost.author)}
                alt={selectedPost.author}
                className="w-10 h-10 rounded-full border border-brand-charcoal/10 object-cover"
                referrerPolicy="no-referrer"
              />
              <div>
                <p className="text-xs font-bold text-brand-charcoal leading-tight">{selectedPost.author}</p>
                <p className="text-[9px] text-brand-charcoal/40 font-sans mt-0.5 uppercase tracking-wider font-bold">
                  Published {selectedPost.publishDate} &bull; Opuwo HQ
                </p>
              </div>
            </div>
          </div>

          {/* Featured Image */}
          <div className="border border-brand-charcoal/10 overflow-hidden h-64 sm:h-96 relative">
            <img
              src={selectedPost.image}
              alt={selectedPost.title}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-brand-charcoal/5" />
          </div>

          {/* Article Content Body */}
          <div className="prose prose-stone max-w-none font-sans">
            {renderMarkdownContent(selectedPost.content)}
          </div>

          {/* 2. Interactive Call-To-Action (Links back to experiences/routes) */}
          {(selectedPost.linkedExperienceId || selectedPost.linkedRouteId) && (
            <div className="border border-brand-charcoal/10 bg-brand-cream/30 p-6 sm:p-8 space-y-6 mt-12">
              <div className="flex items-center space-x-2 text-brand-terracotta">
                <Compass className="w-5 h-5 animate-spin-slow" />
                <span className="text-[10px] font-bold uppercase tracking-[0.25em]">Recommended Expedition</span>
              </div>
              
              {/* Linked EXPERIENCE card */}
              {selectedPost.linkedExperienceId && (() => {
                const exp = experiences.find(e => e.id === selectedPost.linkedExperienceId);
                if (!exp) return null;
                return (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 bg-white border border-brand-charcoal/10 p-4 sm:p-5">
                    <div className="sm:col-span-1 h-36 border border-brand-charcoal/5 overflow-hidden">
                      <img
                        src={exp.image}
                        alt={exp.title}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="sm:col-span-2 flex flex-col justify-between space-y-4">
                      <div className="space-y-1.5">
                        <span className="text-[9px] font-bold uppercase tracking-widest text-brand-terracotta bg-brand-cream px-2 py-0.5 border border-brand-charcoal/5">
                          {exp.category}
                        </span>
                        <h4 className="font-serif font-bold text-brand-charcoal text-sm sm:text-base leading-snug">
                          {exp.title}
                        </h4>
                        <p className="text-[11px] text-brand-charcoal/60 line-clamp-2 leading-relaxed">
                          {exp.shortDescription}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-brand-charcoal/5">
                        <div>
                          <span className="block text-[8px] font-bold uppercase tracking-widest text-brand-charcoal/40">Guiding Fee</span>
                          <span className="font-mono text-xs sm:text-sm font-bold text-brand-terracotta">
                            N$ {exp.priceNad.toLocaleString()} <span className="text-[9px] font-sans font-normal text-brand-charcoal/50">/ guest</span>
                          </span>
                        </div>
                        <button
                          onClick={() => setTab("experiences", exp.id)}
                          className="px-4 py-2 bg-brand-charcoal hover:bg-brand-terracotta text-white font-bold text-[9px] uppercase tracking-widest transition-colors cursor-pointer rounded-none flex items-center space-x-1.5"
                        >
                          <span>Book Experience</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })()}

              {/* Linked ROUTE card */}
              {selectedPost.linkedRouteId && (() => {
                const route = selfDriveRoutes.find(r => r.id === selectedPost.linkedRouteId);
                if (!route) return null;
                return (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 bg-white border border-brand-charcoal/10 p-4 sm:p-5">
                    <div className="sm:col-span-1 h-36 border border-brand-charcoal/5 overflow-hidden">
                      <img
                        src={route.image}
                        alt={route.title}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="sm:col-span-2 flex flex-col justify-between space-y-4">
                      <div className="space-y-1.5">
                        <span className="text-[9px] font-bold uppercase tracking-widest text-brand-terracotta bg-brand-cream px-2 py-0.5 border border-brand-charcoal/5">
                          GPS Route Pack
                        </span>
                        <h4 className="font-serif font-bold text-brand-charcoal text-sm sm:text-base leading-snug">
                          {route.title}
                        </h4>
                        <p className="text-[11px] text-brand-charcoal/60 line-clamp-2 leading-relaxed">
                          {route.shortDescription}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-brand-charcoal/5">
                        <div>
                          <span className="block text-[8px] font-bold uppercase tracking-widest text-brand-charcoal/40">Digital Pack</span>
                          <span className="font-mono text-xs sm:text-sm font-bold text-brand-terracotta">
                            N$ {route.priceNad.toLocaleString()} <span className="text-[9px] font-sans font-normal text-brand-charcoal/50">/ instant download</span>
                          </span>
                        </div>
                        <button
                          onClick={() => setTab("routes", route.id)}
                          className="px-4 py-2 bg-brand-charcoal hover:bg-brand-terracotta text-white font-bold text-[9px] uppercase tracking-widest transition-colors cursor-pointer rounded-none flex items-center space-x-1.5"
                        >
                          <span>Get GPS Route Pack</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>
          )}

          {/* Bottom Back Button */}
          <div className="pt-6 border-t border-brand-charcoal/10 flex justify-between items-center text-xs">
            <button
              onClick={() => setSelectedPost(null)}
              className="inline-flex items-center space-x-2 text-brand-charcoal/60 hover:text-brand-terracotta transition-colors font-bold uppercase tracking-widest cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to all Insights</span>
            </button>
            <span className="text-brand-charcoal/40 font-bold uppercase tracking-widest text-[9px]">
              &copy; Kunene Trails
            </span>
          </div>

        </div>
      ) : (
        /* 3. Main Blog Listing View */
        <div className="space-y-12">
          
          {/* Header */}
          <div className="space-y-4 border-b border-brand-charcoal/10 pb-8 text-center sm:text-left">
            <span className="text-brand-terracotta font-sans font-bold text-[10px] uppercase tracking-[0.3em] block">
              Local Tips & Kunene Insights
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl font-light text-brand-charcoal leading-none">
              Explore Kunene <span className="italic font-normal">Wisely</span>
            </h1>
            <p className="text-xs sm:text-sm text-brand-charcoal/60 max-w-2xl leading-relaxed font-sans">
              Expert advice on deep Kaokoland navigation, wildlife tracking seasons, and Himba cultural etiquette. Written by local translators and overland veterans in Opuwo.
            </p>
          </div>

          {/* Filtering Categories Bar */}
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 border-b border-brand-charcoal/5 pb-4">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 text-[10px] font-bold uppercase tracking-widest transition-all cursor-pointer rounded-none border ${
                  activeCategory === cat
                    ? "bg-brand-charcoal border-brand-charcoal text-white"
                    : "border-brand-charcoal/10 hover:border-brand-terracotta text-brand-charcoal/60 hover:text-brand-terracotta bg-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Empty State */}
          {filteredPosts.length === 0 && (
            <div className="text-center py-20 space-y-4 bg-brand-cream/30 border border-brand-charcoal/10">
              <ShieldAlert className="w-8 h-8 text-brand-terracotta mx-auto" />
              <p className="font-serif text-lg font-light text-brand-charcoal">No articles under this category yet</p>
              <button
                onClick={() => setActiveCategory("All")}
                className="px-5 py-2.5 bg-brand-charcoal text-white text-[10px] font-bold uppercase tracking-widest hover:bg-brand-terracotta transition-colors"
              >
                Show All Articles
              </button>
            </div>
          )}

          {/* Grid Layout of Articles */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {filteredPosts.map((post) => (
              <article
                key={post.id}
                className="bg-white border border-brand-charcoal/10 flex flex-col justify-between hover:border-brand-terracotta transition-all duration-300 group hover:shadow-xs"
              >
                {/* Thumbnail */}
                <div className="h-48 overflow-hidden relative border-b border-brand-charcoal/10">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 text-[9px] font-bold uppercase tracking-widest text-brand-terracotta bg-white/95 border border-brand-charcoal/10 shadow-xs">
                      {post.category}
                    </span>
                  </div>
                </div>

                {/* Info */}
                <div className="p-5 flex-grow space-y-3">
                  <div className="flex items-center space-x-2 text-[9px] text-brand-charcoal/45 uppercase tracking-wider font-bold">
                    <span>{post.publishDate}</span>
                    <span>&bull;</span>
                    <span>{post.readTime}</span>
                  </div>
                  
                  <h3 className="font-serif font-bold text-brand-charcoal text-base leading-snug group-hover:text-brand-terracotta transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  
                  <p className="text-brand-charcoal/60 text-xs leading-relaxed font-sans line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>

                {/* Read Button */}
                <div className="p-5 pt-0">
                  <button
                    onClick={() => setSelectedPost(post)}
                    className="w-full py-2.5 border border-brand-charcoal/15 group-hover:bg-brand-charcoal group-hover:text-white group-hover:border-brand-charcoal text-brand-charcoal font-bold text-[9px] uppercase tracking-widest transition-all duration-200 cursor-pointer text-center"
                  >
                    Read Full Insight
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Bottom Stewardship Trust Banner */}
          <div className="bg-brand-cream border border-brand-charcoal/10 p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-6 justify-between mt-16">
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-white border border-brand-charcoal/10 flex items-center justify-center shrink-0">
                <Award className="w-6 h-6 text-brand-terracotta" />
              </div>
              <div className="space-y-1">
                <h4 className="font-serif font-bold text-brand-charcoal text-sm leading-tight">Authentic Cultural Custodianship</h4>
                <p className="text-[11px] text-brand-charcoal/60 font-sans leading-relaxed max-w-xl">
                  These insights are provided directly by Uarije Karutja, co-founder and accredited translator. Every tip ensures that you approach the Kunene Region as a supportive guest rather than a tourist.
                </p>
              </div>
            </div>
            <button
              onClick={() => setTab("about", null)}
              className="w-full sm:w-auto px-6 py-3 border border-brand-charcoal hover:bg-brand-charcoal hover:text-white font-bold text-[9px] uppercase tracking-widest transition-all shrink-0 cursor-pointer"
            >
              Learn Stewardship Code
            </button>
          </div>

        </div>
      )}
    </div>
  );
}
