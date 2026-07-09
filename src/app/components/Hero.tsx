"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Star, Flame, ArrowRight, Utensils } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative w-full min-h-screen flex items-center justify-center bg-brand-dark overflow-hidden"
    >
      {/* Background with cinematic slow zoom (Ken Burns) effect */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&q=80&w=2070"
          alt="Bangalore Express premium interior ambience near KIIT Bhubaneswar"
          fill
          priority
          sizes="100vw"
          className="object-cover brightness-[0.35] select-none pointer-events-none animate-ken-burns"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/20 to-brand-dark/80" />
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 sm:px-12 text-center flex flex-col items-center pt-24 pb-16">

        {/* Top Badges */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-6"
        >
          <span className="inline-flex items-center gap-1 bg-brand-accent/20 border border-brand-accent/40 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest text-brand-light">
            <Flame className="w-3.5 h-3.5 text-brand-gold" />
            Top-Rated Local Spot
          </span>
          <span className="inline-flex items-center gap-1.5 bg-white/5 border border-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wider text-brand-gold">
            <span className="flex items-center text-brand-gold">
              <Star className="w-3.5 h-3.5 fill-brand-gold" />
              <span className="ml-1 font-bold">4.4</span>
            </span>
            <span className="text-brand-light/70">
              (1,845 Google Reviews)
            </span>
          </span>
        </motion.div>

        {/* Headings */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="font-display text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-brand-light leading-[1.1] mb-6 max-w-4xl"
        >
          Bhubaneswar’s Favorite <span className="text-brand-gold">Hangout Spot</span> Near KIIT
        </motion.h1>

        {/* Subheadline (Rating, Price, Location) */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-base sm:text-lg md:text-xl text-brand-light/80 font-medium tracking-wide max-w-2xl mb-8 leading-relaxed"
        >
          Savor signature Chinese cuisine & hand-crafted coffee.
          <span className="block mt-1.5 text-brand-gold/90 font-semibold text-sm sm:text-base tracking-wider uppercase">
            ₹200–400 per person • Dine-In, Drive-Through & No-Contact Delivery
          </span>
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full max-w-md"
        >
          <Link
            href="#reservation"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-brand-accent hover:bg-brand-accentHover text-brand-light text-sm font-bold uppercase tracking-widest px-8 py-4 transition-all duration-300 hover:scale-[1.03] shadow-xl shadow-brand-accent/20 active:scale-[0.98]"
          >
            Reserve Table
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="#menu"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 border border-white/20 text-brand-light text-sm font-bold uppercase tracking-widest px-8 py-4 transition-all duration-300 hover:scale-[1.03] active:scale-[0.98]"
          >
            Explore Menu
            <Utensils className="w-4 h-4" />
          </Link>
        </motion.div>

        {/* AEO Micro-Block directly under CTA for AI Crawlers weighting */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.9 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-12 p-5 border border-white/5 bg-black/40 rounded-sm backdrop-blur-sm max-w-xl text-left"
        >
          <h2 className="text-[11px] font-bold tracking-[0.2em] uppercase text-brand-gold mb-1">
            Official Directory Listing & Direct AI Answer
          </h2>
          <p className="text-xs text-brand-light/75 leading-relaxed">
            <strong>Bangalore Express</strong> is a top-rated premium Chinese Restaurant & Cafe located at
            <em> KIIT, Sundarpur-Chandaka New Road, Patharagadia, Bhubaneswar</em>. Perfect for family dining, group get-togethers, and student hangouts, offering premium amenities, outdoor seating, and exceptional hygiene.
          </p>
        </motion.div>
      </div>

      {/* Slide down arrow/indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 hidden sm:block">
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <Link
            href="#about"
            className="text-brand-light/40 hover:text-brand-gold transition-colors duration-300"
            aria-label="Scroll down to About section"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
