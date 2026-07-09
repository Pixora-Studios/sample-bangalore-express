"use client";

import Image from "next/image";
import { Heart, MessageCircle, ExternalLink } from "lucide-react";

interface InstagramPost {
  id: string;
  image: string;
  likes: string;
  comments: string;
  caption: string;
}

const INSTAGRAM_POSTS: InstagramPost[] = [
  {
    id: "1",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=500",
    likes: "428",
    comments: "34",
    caption: "Weekend mood is officially ON. Grab your squad and join us for breezy outdoor seating vibes! ✨🍢 #bangaloreexpress #kiit #bhubaneswar"
  },
  {
    id: "2",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&q=80&w=500",
    likes: "512",
    comments: "49",
    caption: "Our masterfully cooked Signature Biryani is waiting for you. Fragrant rice, perfect spices. 🍛🤤 #bestbiryani #familydining #bhubaneswarfoodie"
  },
  {
    id: "3",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&q=80&w=500",
    likes: "385",
    comments: "22",
    caption: "Fuel your lectures with Bhubaneswar's finest Frappé Coffee. Rich, creamy, and ice cold. ☕❄️ #cafekiiit #studenthangout #frappe"
  },
  {
    id: "4",
    image: "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&q=80&w=500",
    likes: "614",
    comments: "55",
    caption: "Crispy, juicy, iconic. Yes, we are talking about our famous Chicken Lollipops! Hot & fresh. 🔥🍗 #chinesefood #kiitcampus #foodstagram"
  }
];

export default function InstagramFeed() {
  return (
    <section id="instagram" className="py-24 bg-brand-charcoal text-brand-light border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6 sm:px-12">

        {/* Title Block */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-16">
          <div className="max-w-xl">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-brand-accent mb-3 block">
              Join the Vibe
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-black tracking-tight leading-none">
              Follow the Vibe <span className="text-brand-gold">@bangaloreexpress</span>
            </h2>
            <p className="text-sm sm:text-base text-brand-light/60 mt-4 leading-relaxed">
              Step inside our feed! Get real-time updates on culinary specials, student deals, and live acoustic music sessions near KIIT Bhubaneswar.
            </p>
          </div>

          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/15 px-6 py-3.5 text-xs font-bold uppercase tracking-widest transition-all duration-300 hover:scale-105 active:scale-[0.98] text-brand-light"
          >
            {/* Direct premium inline Instagram SVG */}
            <svg
              className="w-4 h-4 text-brand-gold fill-none stroke-current"
              viewBox="0 0 24 24"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
            </svg>
            Visit Instagram
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Live-like Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {INSTAGRAM_POSTS.map((post) => (
            <a
              key={post.id}
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square bg-brand-dark overflow-hidden border border-white/5 hover:border-brand-accent/30 transition-all duration-500"
            >
              <Image
                src={post.image}
                alt={post.caption}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out brightness-95"
              />

              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-brand-dark/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-6">
                <div className="flex items-center justify-between text-brand-light/90">
                  <div className="flex items-center gap-1.5">
                    <Heart className="w-4 h-4 text-brand-accent fill-brand-accent" />
                    <span className="text-sm font-bold">{post.likes}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MessageCircle className="w-4 h-4 text-brand-gold fill-brand-gold" />
                    <span className="text-sm font-bold">{post.comments}</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-xs text-brand-light/80 line-clamp-3 leading-relaxed">
                    {post.caption}
                  </p>
                  <span className="text-[10px] font-bold text-brand-gold uppercase tracking-widest block">
                    View Post →
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
}
