"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ShieldCheck, Heart, Coffee, Compass } from "lucide-react";

const EDITORIAL_BLOCKS = [
  {
    icon: Compass,
    title: "Vibrant Hangout & Ambience",
    tagline: "Where KIIT Comes Together",
    description: "Nestled right near the KIIT campus in Bhubaneswar, Bangalore Express is the ultimate destination for students, families, and professionals alike. Enjoy our beautifully crafted modern indoor dining spaces or chill with friends in our highly popular breezy outdoor seating area, perfect for casual meetups and memorable conversations.",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1000",
    alt: "Beautiful modern outdoor seating and vibrant ambience at Bangalore Express near KIIT Bhubaneswar"
  },
  {
    icon: ShieldCheck,
    title: "Flawless Kitchen Hygiene",
    tagline: "Our Commitment to Safety",
    description: "We maintain a high-precision, impeccably hygienic kitchen following strict safety guidelines. From sourcing fresh ingredients to cooking and serving, our professional staff ensures a clean environment, earning us trust as a premier, clean family restaurant on Sundarpur-Chandaka New Road.",
    image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=1000",
    alt: "Hygienic kitchen and fresh food preparation at Bangalore Express Bhubaneswar"
  },
  {
    icon: Heart,
    title: "Warm, Attentive Service",
    tagline: "Polite Staff & Swift Delivery",
    description: "Our dedicated staff is trained to deliver professional, friendly table service, ensuring every detail is perfect for your family or friends. Whether you choose to dine-in, pick up via our Drive-through, or request No-contact delivery, expect swift, polite attention that ensures an amazing dining experience.",
    image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=1000",
    alt: "Attentive hospitality and exceptional dining service at Bangalore Express KIIT"
  },
  {
    icon: Coffee,
    title: "Signature Chinese & Coffee",
    tagline: "A Culinary Journey",
    description: "We are renowned for our masterfully prepared Chinese dishes like Chicken Lollipop and Man Chow Soup, paired with the best Biryani in Patharagadia, and refreshing craft drinks like Frappé Coffee, Oreo Shake, and French Fries. Come experience why we are rated 4.4 stars by over 1,845 guests.",
    image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&q=80&w=1000",
    alt: "A premium array of delicious food and drinks served at Bangalore Express Bhubaneswar"
  }
];

export default function About() {
  return (
    <section id="about" className="py-24 sm:py-32 bg-brand-cream dark:bg-brand-dark/50 text-brand-dark dark:text-brand-light">
      <div className="max-w-7xl mx-auto px-6 sm:px-12">

        {/* Editorial Title / Hero block */}
        <div className="max-w-3xl mb-20">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-brand-accent mb-3 block">
            About Bangalore Express
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-black tracking-tight leading-[1.1] mb-6">
            A premium sanctuary of premium dining, custom coffee & friendly vibes.
          </h2>
          <p className="text-base sm:text-lg text-brand-muted leading-relaxed">
            As Bhubaneswar&apos;s go-to family restaurant & cafe near the KIIT campus, Bangalore Express blends rich Chinese heritage with cozy hangout aesthetics, offering an exceptional escape from the city rush.
          </p>
        </div>

        {/* Editorial Blocks: Alternating Layout */}
        <div className="space-y-24 sm:space-y-36">
          {EDITORIAL_BLOCKS.map((block, index) => {
            const Icon = block.icon;
            const isEven = index % 2 === 0;

            return (
              <div
                key={block.title}
                className={`flex flex-col ${
                  isEven ? "lg:flex-row" : "lg:flex-row-reverse"
                } gap-12 lg:gap-20 items-center`}
              >
                {/* Text Block */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8 }}
                  className="w-full lg:w-1/2 space-y-6"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-brand-accent/5 dark:bg-brand-accent/15 border border-brand-accent/20 rounded-sm text-brand-accent">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-bold tracking-[0.2em] text-brand-gold uppercase">
                      {block.tagline}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight">
                    {block.title}
                  </h3>

                  <p className="text-sm sm:text-base text-brand-muted leading-relaxed">
                    {block.description}
                  </p>
                </motion.div>

                {/* Image Block with subtle Parallax / Scaling effect */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8 }}
                  className="w-full lg:w-1/2 aspect-[4/3] relative overflow-hidden bg-brand-charcoal border border-brand-dark/10 dark:border-white/10 group shadow-lg"
                >
                  <Image
                    src={block.image}
                    alt={block.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out brightness-[0.95] dark:brightness-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
                </motion.div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
