"use client";

import Image from "next/image";
import Link from "next/link";
import { Calendar, ArrowRight, Sparkles } from "lucide-react";

interface EventItem {
  id: string;
  title: string;
  date: string;
  description: string;
  image: string;
  tag: string;
  ctaText: string;
  ctaLink: string;
}

const EVENTS: EventItem[] = [
  {
    id: "1",
    title: "Acoustic Saturday Nights",
    date: "Every Saturday, 7:00 PM onwards",
    description: "Unwind your weekend under the stars. Join us in our breezy outdoor garden for live acoustic tunes by local artists, paired with our signature mocktails and fresh Chinese starters.",
    image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&q=80&w=600",
    tag: "Live Music",
    ctaText: "Reserve a Table",
    ctaLink: "#reservation"
  },
  {
    id: "2",
    title: "KIIT Special Student Discount",
    date: "Valid Mon - Fri, 11:30 AM - 4:00 PM",
    description: "Show your valid KIIT University Student ID and claim an instant flat 15% discount on all starters, gourmet coffees, and main courses. The ultimate budget-friendly hangout deal!",
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=600",
    tag: "Exclusive Offer",
    ctaText: "View Menu",
    ctaLink: "#menu"
  },
  {
    id: "3",
    title: "Gourmet Chinese Food Festival",
    date: "Annual Winter Season Celebration",
    description: "Experience premium culinary limits. Our master chefs prepare exclusive street-style Chinese delicacies, spicy Hunan gravies, and premium dim sums, crafted to perfection in our clean kitchen.",
    image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&q=80&w=600",
    tag: "Food Festival",
    ctaText: "Check Specialties",
    ctaLink: "#menu"
  }
];

export default function Events() {
  return (
    <section id="events" className="py-24 sm:py-32 bg-brand-light dark:bg-brand-dark text-brand-dark dark:text-brand-light">
      <div className="max-w-7xl mx-auto px-6 sm:px-12">

        {/* Title block */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-brand-accent mb-3 block">
            Happening at Bangalore Express
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-black tracking-tight leading-none mb-6">
            Offers &amp; <span className="text-brand-gold">Experiences</span>
          </h2>
          <p className="text-sm sm:text-base text-brand-muted max-w-lg mx-auto">
            From live music nights to special student discounts, we are always cooking up ways to make your hangout near KIIT memorable.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {EVENTS.map((evt) => (
            <div
              key={evt.id}
              className="group flex flex-col justify-between bg-brand-cream dark:bg-brand-charcoal border border-brand-dark/5 dark:border-white/5 overflow-hidden transition-all duration-500 hover:shadow-xl hover:border-brand-accent/20"
            >
              {/* Event Image */}
              <div className="relative aspect-[16/10] overflow-hidden bg-black/20">
                <Image
                  src={evt.image}
                  alt={evt.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out brightness-95"
                />

                {/* Event tag */}
                <span className="absolute top-4 left-4 bg-brand-accent text-brand-light text-[9px] font-extrabold uppercase tracking-widest px-3 py-1.5 shadow-md border border-brand-accent/30 flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-brand-gold" />
                  {evt.tag}
                </span>
              </div>

              {/* Event Content Info */}
              <div className="p-6 flex-grow flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-xs font-semibold text-brand-gold">
                    <Calendar className="w-4 h-4" />
                    <span>{evt.date}</span>
                  </div>

                  <h3 className="font-display text-xl font-bold tracking-tight text-brand-dark dark:text-brand-light group-hover:text-brand-accent dark:group-hover:text-brand-gold transition-colors duration-300">
                    {evt.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-brand-muted leading-relaxed">
                    {evt.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-brand-dark/5 dark:border-white/5">
                  <Link
                    href={evt.ctaLink}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-brand-accent dark:text-brand-gold hover:text-brand-accentHover dark:hover:text-brand-light transition-colors duration-300"
                  >
                    {evt.ctaText}
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
