"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Menu", href: "#menu" },
  { label: "Gallery", href: "#gallery" },
  { label: "Events", href: "#events" },
  { label: "Reviews", href: "#reviews" },
  { label: "Location", href: "#location" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "glassmorphism bg-brand-dark/85 py-4 shadow-xl"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-12 flex items-center justify-between">
          {/* Logo */}
          <Link href="#hero" className="flex flex-col">
            <span className="font-display text-lg sm:text-xl font-bold tracking-widest text-brand-light uppercase">
              Bangalore Express
            </span>
            <span className="text-[10px] tracking-[0.25em] text-brand-gold uppercase -mt-1 font-semibold">
              Chinese Restaurant & Cafe
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center space-x-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm font-medium tracking-wide text-brand-light/80 hover:text-brand-gold transition-colors duration-300 relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-brand-gold hover:after:w-full after:transition-all after:duration-300"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <Link
              href="#reservation"
              className="inline-flex items-center gap-1.5 bg-brand-accent hover:bg-brand-accentHover text-brand-light text-xs font-semibold uppercase tracking-widest px-5 py-3 rounded-none transition-all duration-300 hover:scale-[1.05] shadow-lg shadow-black/25 active:scale-[0.98]"
            >
              Reserve Table
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-brand-light p-1.5 focus:outline-none focus:ring-1 focus:ring-brand-gold/50"
            aria-label="Toggle Navigation Menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-brand-dark/95 backdrop-blur-md transition-transform duration-500 lg:hidden ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col justify-center items-center h-full space-y-8 px-6">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-xl font-medium tracking-widest text-brand-light hover:text-brand-gold transition-colors duration-300 uppercase"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="#reservation"
            onClick={() => setIsMobileMenuOpen(false)}
            className="inline-flex items-center gap-1.5 bg-brand-accent hover:bg-brand-accentHover text-brand-light text-sm font-semibold uppercase tracking-widest px-8 py-4 rounded-none transition-all duration-300 w-full justify-center max-w-xs shadow-lg shadow-black/40"
          >
            Reserve Table
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </>
  );
}
