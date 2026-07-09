"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, Info, Eye } from "lucide-react";

interface GalleryItem {
  src: string;
  alt: string;
  category: "Food" | "Drinks" | "Vibe";
  aspect: string; // Tailwinds custom height config classes
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    src: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&q=80&w=800",
    alt: "Fragrant Biryani dish with chicken lollipop served at Bangalore Express Bhubaneswar",
    category: "Food",
    aspect: "aspect-[3/4]"
  },
  {
    src: "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&q=80&w=800",
    alt: "Premium interior dine-in lighting and wooden tables at Bangalore Express family restaurant KIIT",
    category: "Vibe",
    aspect: "aspect-square"
  },
  {
    src: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=800",
    alt: "Cooling fresh mint Watermelon Mojito drink served at Bangalore Express cafe Sundarpur-Chandaka New Road",
    category: "Drinks",
    aspect: "aspect-[4/3]"
  },
  {
    src: "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&q=80&w=800",
    alt: "Gourmet Chicken Lollipop platter cooked fresh at Bangalore Express Patharagadia Bhubaneswar",
    category: "Food",
    aspect: "aspect-square"
  },
  {
    src: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&q=80&w=800",
    alt: "Rich blended chocolate Frappé Coffee topped with cream from Bangalore Express",
    category: "Drinks",
    aspect: "aspect-[3/4]"
  },
  {
    src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800",
    alt: "Popular outdoor terrace seating area for group hangouts at Bangalore Express cafe Bhubaneswar",
    category: "Vibe",
    aspect: "aspect-[16/9]"
  },
  {
    src: "https://images.unsplash.com/photo-1564355808539-22fda35bed7e?auto=format&fit=crop&q=80&w=800",
    alt: "Indulgent Belgian Chocolate Brownie served warm with melting vanilla bean ice cream",
    category: "Food",
    aspect: "aspect-square"
  },
  {
    src: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&q=80&w=800",
    alt: "Thick creamy Oreo shake with real cookie crumbs from Bangalore Express",
    category: "Drinks",
    aspect: "aspect-[3/4]"
  }
];

const CATEGORIES = ["All", "Food", "Drinks", "Vibe"];

export default function Gallery() {
  const [activeTab, setActiveTab] = useState<string>("All");
  const [selectedImg, setSelectedImg] = useState<GalleryItem | null>(null);

  const filteredItems = activeTab === "All"
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category === activeTab);

  return (
    <section id="gallery" className="py-24 sm:py-32 bg-brand-cream dark:bg-brand-dark/30 text-brand-dark dark:text-brand-light">
      <div className="max-w-7xl mx-auto px-6 sm:px-12">

        {/* Title Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-brand-accent mb-3 block">
            Visual Storytelling
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-black tracking-tight leading-none mb-6">
            The Vibe &amp; <span className="text-brand-gold">Craft</span>
          </h2>
          <p className="text-sm sm:text-base text-brand-muted leading-relaxed max-w-xl mx-auto">
            Take a visual tour through our premium Chinese dishes, handcrafted beverages, cozy modern interiors, and peaceful outdoor hangout spots.
          </p>

          {/* Filter Tabs */}
          <div className="flex justify-center items-center gap-2 mt-10 overflow-x-auto pb-4 no-scrollbar">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`px-6 py-2 text-xs font-bold uppercase tracking-widest border rounded-none transition-all duration-300 ${
                  activeTab === cat
                    ? "bg-brand-dark text-brand-light dark:bg-brand-light dark:text-brand-dark border-brand-dark dark:border-brand-light"
                    : "bg-transparent text-brand-muted border-brand-dark/10 dark:border-white/10 hover:text-brand-dark dark:hover:text-brand-light"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry / Justified Columns Grid */}
        <motion.div
          layout
          className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.src}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                onClick={() => setSelectedImg(item)}
                className={`break-inside-avoid relative w-full ${item.aspect} bg-brand-charcoal overflow-hidden group cursor-pointer border border-brand-dark/5 dark:border-white/5 shadow-md`}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out brightness-95 group-hover:brightness-[0.8]"
                />

                {/* Hover overlay with action text and icon */}
                <div className="absolute inset-0 flex flex-col justify-end p-6 opacity-0 group-hover:opacity-100 bg-gradient-to-t from-brand-dark/90 via-brand-dark/40 to-transparent transition-opacity duration-300 pointer-events-none">
                  <div className="flex items-center gap-2 text-brand-gold text-xs font-bold uppercase tracking-wider mb-1.5">
                    <Eye className="w-4 h-4" />
                    <span>View Image</span>
                  </div>
                  <p className="text-xs text-brand-light/90 leading-relaxed font-medium line-clamp-2">
                    {item.alt}
                  </p>
                </div>

                {/* Corner quick category flag */}
                <span className="absolute top-4 right-4 bg-black/40 border border-white/10 backdrop-blur-md px-2.5 py-1 text-[9px] font-bold uppercase tracking-widest text-brand-light/95 pointer-events-none">
                  {item.category}
                </span>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Framer Motion Lightbox Portal */}
        <AnimatePresence>
          {selectedImg && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedImg(null)}
              className="fixed inset-0 bg-brand-dark/95 z-50 flex items-center justify-center p-4 sm:p-10 backdrop-blur-lg cursor-zoom-out"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedImg(null)}
                className="absolute top-6 right-6 p-2 bg-white/5 border border-white/10 hover:bg-white/15 text-brand-light transition-colors duration-300 focus:outline-none"
                aria-label="Close Lightbox"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Lightbox content container */}
              <motion.div
                initial={{ scale: 0.95, y: 15 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 15 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                onClick={(e) => e.stopPropagation()}
                className="max-w-4xl w-full flex flex-col bg-brand-charcoal border border-white/10 shadow-2xl relative cursor-default overflow-hidden"
              >
                <div className="relative aspect-[4/3] sm:aspect-[16/10] w-full">
                  <Image
                    src={selectedImg.src}
                    alt={selectedImg.alt}
                    fill
                    sizes="100vw"
                    className="object-cover"
                  />
                </div>

                {/* Info Bar */}
                <div className="p-5 sm:p-6 bg-brand-charcoal flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t border-white/5">
                  <div className="space-y-1">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-brand-gold">
                      <Info className="w-3.5 h-3.5" />
                      {selectedImg.category} Collection
                    </span>
                    <p className="text-sm text-brand-light/90 leading-relaxed font-semibold">
                      {selectedImg.alt}
                    </p>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-muted shrink-0">
                    Bangalore Express
                  </span>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
