"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

interface Review {
  id: string;
  author: string;
  role: string;
  rating: number;
  content: string;
}

const REVIEWS: Review[] = [
  {
    id: "1",
    author: "Aman Sen",
    role: "Local Guide",
    rating: 5,
    content: "Bangalore Express has the absolute best outdoor seating near KIIT. It's our favorite hangout spot after long lectures. The staff is polite, and the Chicken Lollipops are always crisp and juicy. Highly recommended!"
  },
  {
    id: "2",
    author: "Priya Mohanty",
    role: "Food Enthusiast",
    rating: 5,
    content: "We came here for a family dinner on a Sunday. The kitchen was spotlessly clean and hygienic, which is rare. The Chicken Soup and Signature Biryani were delicious, and the Belgian Brownie is out of this world."
  },
  {
    id: "3",
    author: "Rohan Das",
    role: "KIIT Student",
    rating: 5,
    content: "Super affordable pricing! Averaging around 200-400 per person for premium quality. The Frappé Coffee is rich and refreshing, and the vibe is highly cinematic. Truly a gem on the Sundarpur-Chandaka New Road."
  },
  {
    id: "4",
    author: "Shreya Sharma",
    role: "Local Guide",
    rating: 5,
    content: "Polite, friendly staff and prompt table service. The outdoor terrace garden lighting is incredibly beautiful. We ordered Chilli Mushrooms and Hot Chocolate — both were top-tier. Perfect hangout spot."
  }
];

export default function Reviews() {
  const [index, setIndex] = useState(0);

  const prevReview = () => {
    setIndex((prev) => (prev === 0 ? REVIEWS.length - 1 : prev - 1));
  };

  const nextReview = () => {
    setIndex((prev) => (prev === REVIEWS.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="reviews" className="py-24 sm:py-32 bg-brand-dark text-brand-light overflow-hidden relative">
      {/* Background Decorative Element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-brand-accent/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-12 relative z-10">

        {/* Apple Stats Style Top Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24 pb-12 border-b border-white/5">

          {/* Large Stat Column */}
          <div className="lg:col-span-5 space-y-4">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-brand-accent block">
              REPUTATION &amp; TRUST
            </span>
            <div className="flex items-baseline gap-4">
              <span className="font-display text-7xl sm:text-8xl font-black tracking-tighter text-brand-gold">
                4.4
              </span>
              <div className="space-y-1">
                <div className="flex items-center text-brand-gold">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-brand-gold text-brand-gold" />
                  ))}
                </div>
                <p className="text-xs font-bold uppercase tracking-widest text-brand-light/75">
                  Google Aggregate Rating
                </p>
              </div>
            </div>

            <p className="text-sm sm:text-base text-brand-muted leading-relaxed">
              Consistently rated as Bhubaneswar&apos;s premier family restaurant and hangout spot, built on over <strong className="text-brand-light font-bold">1,845 organic guest reviews</strong>.
            </p>
          </div>

          {/* Spacer */}
          <div className="hidden lg:block lg:col-span-1 h-32 border-r border-white/5" />

          {/* Review themes */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-6">
            <div className="p-5 border border-white/5 bg-brand-charcoal/40 rounded-sm">
              <span className="text-[10px] font-bold text-brand-gold uppercase tracking-widest block mb-1">Theme 1</span>
              <h3 className="text-sm sm:text-base font-bold text-brand-light mb-1.5">Strong Ambience</h3>
              <p className="text-xs text-brand-muted leading-relaxed">Highly popular indoor &amp; breezy outdoor terrace spaces.</p>
            </div>
            <div className="p-5 border border-white/5 bg-brand-charcoal/40 rounded-sm">
              <span className="text-[10px] font-bold text-brand-gold uppercase tracking-widest block mb-1">Theme 2</span>
              <h3 className="text-sm sm:text-base font-bold text-brand-light mb-1.5">Hygienic Kitchen</h3>
              <p className="text-xs text-brand-muted leading-relaxed">Meticulous cleanliness and safe preparation standards.</p>
            </div>
            <div className="p-5 border border-white/5 bg-brand-charcoal/40 rounded-sm">
              <span className="text-[10px] font-bold text-brand-gold uppercase tracking-widest block mb-1">Theme 3</span>
              <h3 className="text-sm sm:text-base font-bold text-brand-light mb-1.5">Attentive Staff</h3>
              <p className="text-xs text-brand-muted leading-relaxed">Courteous, polite tableside service &amp; fast delivery.</p>
            </div>
            <div className="p-5 border border-white/5 bg-brand-charcoal/40 rounded-sm">
              <span className="text-[10px] font-bold text-brand-gold uppercase tracking-widest block mb-1">Theme 4</span>
              <h3 className="text-sm sm:text-base font-bold text-brand-light mb-1.5">Student Hangout</h3>
              <p className="text-xs text-brand-muted leading-relaxed">The ideal, cozy, budget-friendly spot for groups near KIIT.</p>
            </div>
          </div>

        </div>

        {/* Testimonials Carousel Section */}
        <div className="max-w-4xl mx-auto">
          <div className="relative bg-brand-charcoal border border-white/5 p-8 sm:p-16 rounded-none shadow-xl">
            <Quote className="absolute top-6 left-6 sm:top-10 sm:left-10 w-10 h-10 sm:w-16 sm:h-16 text-white/[0.03] pointer-events-none" />

            <div className="relative min-h-[160px] flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-6 text-center"
                >
                  <p className="font-display text-base sm:text-xl md:text-2xl font-medium tracking-tight italic leading-relaxed text-brand-light/95">
                    &ldquo;{REVIEWS[index].content}&rdquo;
                  </p>

                  <div className="space-y-1">
                    <h4 className="text-sm sm:text-base font-extrabold text-brand-gold tracking-wider uppercase">
                      {REVIEWS[index].author}
                    </h4>
                    <span className="text-[11px] font-bold uppercase tracking-widest text-brand-muted">
                      {REVIEWS[index].role}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Navigation Arrows */}
            <div className="absolute bottom-6 right-6 sm:bottom-10 sm:right-10 flex items-center gap-3">
              <button
                onClick={prevReview}
                className="p-2 sm:p-2.5 bg-white/5 hover:bg-white/10 border border-white/10 text-brand-light transition-all focus:outline-none focus:ring-1 focus:ring-brand-gold/40"
                aria-label="Previous Review"
              >
                <ChevronLeft className="w-4 h-4 sm:w-5 h-5" />
              </button>
              <button
                onClick={nextReview}
                className="p-2 sm:p-2.5 bg-white/5 hover:bg-white/10 border border-white/10 text-brand-light transition-all focus:outline-none focus:ring-1 focus:ring-brand-gold/40"
                aria-label="Next Review"
              >
                <ChevronRight className="w-4 h-4 sm:w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
