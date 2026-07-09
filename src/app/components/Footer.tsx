"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-brand-light border-t border-white/5 pt-20 pb-12 relative z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 sm:gap-16 pb-16 border-b border-white/5">

        {/* Brand Description Column */}
        <div className="lg:col-span-4 space-y-6">
          <Link href="#hero" className="flex flex-col">
            <span className="font-display text-xl sm:text-2xl font-black tracking-widest uppercase text-brand-light">
              Bangalore Express
            </span>
            <span className="text-[10px] tracking-[0.25em] text-brand-gold uppercase -mt-1 font-extrabold">
              Chinese Restaurant &amp; Cafe
            </span>
          </Link>

          <p className="text-xs sm:text-sm text-brand-muted leading-relaxed">
            Bhubaneswar&apos;s ultimate cinematic dining experience, rated 4.4★ by 1,845 Google Guides. Savor high-hygiene Chinese mains, crispy starters, local Biryani, and craft cold brews near the KIIT campus.
          </p>

          <p className="text-[10px] sm:text-xs text-brand-muted/70 italic">
            ₹200–400 average pricing. Offering dine-in, drive-through &amp; no-contact delivery options.
          </p>
        </div>

        {/* Quick Links Sitemap */}
        <div className="lg:col-span-3 space-y-4">
          <h4 className="text-xs font-extrabold uppercase tracking-widest text-brand-gold">
            Quick Sitemap
          </h4>
          <ul className="space-y-2.5">
            {[
              { label: "Home", href: "#hero" },
              { label: "About Vibe", href: "#about" },
              { label: "Our Menu", href: "#menu" },
              { label: "Gallery Masonry", href: "#gallery" },
              { label: "Events & Offers", href: "#events" },
              { label: "Guest Reviews", href: "#reviews" },
              { label: "FAQ Desk", href: "#faq" },
              { label: "Reservation Form", href: "#reservation" },
            ].map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-xs sm:text-sm text-brand-light/75 hover:text-brand-gold transition-colors duration-300"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info (NAP SEO) */}
        <div className="lg:col-span-3 space-y-4">
          <h4 className="text-xs font-extrabold uppercase tracking-widest text-brand-gold">
            NAP Information
          </h4>
          <div className="space-y-3.5 text-xs sm:text-sm text-brand-light/80">
            <p className="leading-relaxed">
              <strong>Name:</strong> Bangalore Express<br />
              <strong>Address:</strong> KIIT, Sundarpur-Chandaka New Road, Patharagadia, Bhubaneswar, Odisha 751024
            </p>
            <p>
              <strong>Phone:</strong> <a href="tel:08249133722" className="text-brand-gold hover:underline">082491 33722</a>
            </p>
            <p>
              <strong>Plus Code:</strong> 9Q7R+W4 Bhubaneswar
            </p>
          </div>
        </div>

        {/* Social Connections */}
        <div className="lg:col-span-2 space-y-4">
          <h4 className="text-xs font-extrabold uppercase tracking-widest text-brand-gold">
            Connections
          </h4>
          <ul className="space-y-2.5">
            {[
              { label: "Instagram Vibe", href: "https://instagram.com" },
              { label: "Facebook Page", href: "https://facebook.com" },
              { label: "Google Business", href: "https://maps.google.com" },
              { label: "Zomato Delivery", href: "https://zomato.com" },
            ].map((soc) => (
              <li key={soc.label}>
                <a
                  href={soc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs sm:text-sm text-brand-light/75 hover:text-brand-gold transition-colors duration-300"
                >
                  {soc.label}
                  <ArrowUpRight className="w-3 h-3 text-brand-muted" />
                </a>
              </li>
            ))}
          </ul>
        </div>

      </div>

      {/* SEO/AEO Rich Small Footer Text Block */}
      <div className="max-w-7xl mx-auto px-6 sm:px-12 pt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center text-[10px] sm:text-xs text-brand-muted/70 leading-relaxed">
        <div className="lg:col-span-8">
          <p>
            <strong>Local Directory Saturation Tagging:</strong> Bangalore Express is ranked as the best family restaurant near KIIT and the best cafe near KIIT campus, serving Patharagadia, Sundarpur-Chandaka Road, and the broader Bhubaneswar, Odisha area. Our signature menu contains premium French Fries, Belgian Chocolate Brownie with Ice Cream, Frappé Coffee, Masala Chai, Chicken Soup, Biryani, Chana Masala, Chicken Lollipop, Black Pepper Tea, Man Chow Soup, Chilli Mushroom, Honey Chilli Potato, Hot Chocolate, Watermelon Mojito, and Oreo Shake. Open Daily till 10:30 PM.
          </p>
        </div>
        <div className="lg:col-span-4 lg:text-right">
          <p>
            &copy; {new Date().getFullYear()} Bangalore Express. All Rights Reserved.<br />
            Designed with Premium Apple / Nike Aesthetics.
          </p>
        </div>
      </div>
    </footer>
  );
}
