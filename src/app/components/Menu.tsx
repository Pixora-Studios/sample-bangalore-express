"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Flame, Utensils, Award } from "lucide-react";

interface MenuItem {
  name: string;
  description: string;
  price: string;
  category: "Soups" | "Starters" | "Chinese Mains" | "Biryani" | "Beverages" | "Desserts";
  isSignature?: boolean;
  image: string;
}

const MENU_ITEMS: MenuItem[] = [
  // Soups
  {
    name: "Chicken Soup",
    description: "Nourishing, premium chicken broth brewed with aromatic garden herbs and tender shredded chicken pieces.",
    price: "₹149",
    category: "Soups",
    image: "https://images.unsplash.com/photo-1603105037880-880cd4edfb0d?auto=format&fit=crop&q=80&w=600",
  },
  {
    name: "Man Chow Soup",
    description: "Classic Chinese soup with finely chopped veggies, mushrooms, rich dark soy, and crispy fried noodles.",
    price: "₹139",
    category: "Soups",
    isSignature: true,
    image: "https://images.unsplash.com/photo-1547592165-e1d17fed6006?auto=format&fit=crop&q=80&w=600",
  },
  // Starters
  {
    name: "Chicken Lollipop",
    description: "Fleshy, juicy chicken drumettes marinated in premium Indo-Chinese spices and deep-fried to crisp excellence.",
    price: "₹249",
    category: "Starters",
    isSignature: true,
    image: "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&q=80&w=600",
  },
  {
    name: "French Fries",
    description: "Classic golden, extra-crisp potato fries seasoned with hand-milled salt, served with premium dip.",
    price: "₹99",
    category: "Starters",
    isSignature: true,
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=600",
  },
  {
    name: "Honey Chilli Potato",
    description: "Crispy fried potato fingers tossed in a thick, premium sweet honey and spicy chilli glaze.",
    price: "₹169",
    category: "Starters",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&q=80&w=600",
  },
  {
    name: "Chilli Mushroom",
    description: "Succulent, fresh garden mushrooms sautéed with vibrant bell peppers, crisp onions, and premium dark soy.",
    price: "₹189",
    category: "Starters",
    image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&q=80&w=600",
  },
  // Chinese Mains
  {
    name: "Chana Masala",
    description: "Tender chickpeas simmered slowly in a rich, tangy onion-tomato gravy with gourmet Indian spices.",
    price: "₹179",
    category: "Chinese Mains",
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&q=80&w=600",
  },
  // Biryani
  {
    name: "Signature Biryani",
    description: "Fragrant long-grain basmati rice layered with premium spices, saffron, and tender slow-cooked meat/vegetables.",
    price: "₹239",
    category: "Biryani",
    isSignature: true,
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&q=80&w=600",
  },
  // Beverages
  {
    name: "Frappé Coffee",
    description: "Premium cold-brewed espresso blended with thick milk, crushed ice, and topped with whipped chocolate ganache.",
    price: "₹129",
    category: "Beverages",
    isSignature: true,
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&q=80&w=600",
  },
  {
    name: "Masala Chai",
    description: "Freshly brewed premium strong tea infused with hand-crushed green cardamom, ginger, and cinnamon.",
    price: "₹49",
    category: "Beverages",
    image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&q=80&w=600",
  },
  {
    name: "Black Pepper Tea",
    description: "A signature soothing blend of premium black tea leaves accented with fresh-ground black pepper and honey.",
    price: "₹59",
    category: "Beverages",
    image: "https://images.unsplash.com/photo-1597481499750-3e6b22637e12?auto=format&fit=crop&q=80&w=600",
  },
  {
    name: "Watermelon Mojito",
    description: "A ultra-refreshing cooler made with fresh watermelon chunks, garden mint, lime, and sparkling soda.",
    price: "₹119",
    category: "Beverages",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=600",
  },
  {
    name: "Oreo Shake",
    description: "Thick, creamy gourmet vanilla ice cream milkshake loaded with real crushed Oreo cookies and chocolate drizzle.",
    price: "₹139",
    category: "Beverages",
    image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&q=80&w=600",
  },
  {
    name: "Hot Chocolate",
    description: "Rich, velvety molten dark chocolate simmered slowly with organic whole milk and vanilla pods.",
    price: "₹129",
    category: "Beverages",
    image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&q=80&w=600",
  },
  // Desserts
  {
    name: "Belgian Chocolate Brownie",
    description: "Warm, rich, fudgy double-chocolate Belgian brownie served with a scoop of premium vanilla bean ice cream.",
    price: "₹159",
    category: "Desserts",
    isSignature: true,
    image: "https://images.unsplash.com/photo-1564355808539-22fda35bed7e?auto=format&fit=crop&q=80&w=600",
  }
];

const CATEGORIES = ["All", "Soups", "Starters", "Chinese Mains", "Biryani", "Beverages", "Desserts"];

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filteredItems = activeCategory === "All"
    ? MENU_ITEMS
    : MENU_ITEMS.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="py-24 sm:py-32 bg-brand-dark text-brand-light">
      <div className="max-w-7xl mx-auto px-6 sm:px-12">

        {/* Header Block */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-16 border-b border-white/5 pb-10">
          <div className="max-w-xl">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-brand-accent mb-3 block">
              Gourmet Selection
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-black tracking-tight leading-none">
              Explore Our <span className="text-brand-gold">Menu</span>
            </h2>
            <p className="text-sm sm:text-base text-brand-light/70 mt-4">
              Carefully curated culinary masterpieces crafted with high-precision kitchen hygiene. Pricing ranges from ₹200–400 per person.
            </p>
          </div>

          {/* Quick info badges */}
          <div className="flex flex-wrap gap-3">
            <span className="inline-flex items-center gap-1.5 text-[10px] sm:text-xs font-bold uppercase tracking-widest bg-brand-accent/20 border border-brand-accent/30 text-brand-light px-3 py-1.5 rounded-none">
              <Flame className="w-3.5 h-3.5 text-brand-gold" />
              Signature Highlighted
            </span>
            <span className="inline-flex items-center gap-1.5 text-[10px] sm:text-xs font-bold uppercase tracking-widest bg-white/5 border border-white/10 text-brand-muted px-3 py-1.5 rounded-none">
              <Utensils className="w-3.5 h-3.5" />
              Hygienic Preparation
            </span>
          </div>
        </div>

        {/* Filter Navigation */}
        <div className="flex items-center overflow-x-auto pb-6 mb-12 gap-2 no-scrollbar border-b border-white/5">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2.5 text-xs font-bold uppercase tracking-widest transition-all duration-300 shrink-0 border rounded-none ${
                activeCategory === category
                  ? "bg-brand-accent text-brand-light border-brand-accent"
                  : "bg-transparent text-brand-light/60 hover:text-brand-light border-white/10 hover:border-white/30"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Grid Container */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={item.name}
                className="group relative bg-brand-charcoal border border-white/5 flex flex-col justify-between hover:border-brand-accent/30 transition-all duration-500 overflow-hidden"
              >
                {/* Product Card Image Container */}
                <div className="relative aspect-[16/10] overflow-hidden bg-black/40">
                  <Image
                    src={item.image}
                    alt={`${item.name} served at Bangalore Express family restaurant/cafe near KIIT`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700 brightness-[0.85] ease-out"
                  />

                  {/* Popular Badge */}
                  {item.isSignature && (
                    <span className="absolute top-4 left-4 inline-flex items-center gap-1 bg-brand-accent text-brand-light text-[9px] font-extrabold uppercase tracking-widest px-2.5 py-1.5 shadow-lg shadow-black/40 z-10 border border-brand-accent/30">
                      <Award className="w-3 h-3 text-brand-gold fill-brand-gold" />
                      Popular
                    </span>
                  )}

                  {/* Dark gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal to-transparent opacity-60" />
                </div>

                {/* Card Info Content */}
                <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="font-display text-lg sm:text-xl font-bold tracking-tight text-brand-light group-hover:text-brand-gold transition-colors duration-300">
                        {item.name}
                      </h3>
                      <span className="font-display text-base font-extrabold text-brand-gold">
                        {item.price}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-brand-muted leading-relaxed line-clamp-2">
                      {item.description}
                    </p>
                  </div>

                  {/* Tiny metadata */}
                  <div className="pt-4 border-t border-white/5 flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-brand-light/50">
                    <span>{item.category}</span>
                    <span className="text-brand-gold/60">Bangalore Express</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
