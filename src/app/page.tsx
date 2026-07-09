"use client";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Menu from "./components/Menu";
import Gallery from "./components/Gallery";
import InstagramFeed from "./components/InstagramFeed";
import Events from "./components/Events";
import Reviews from "./components/Reviews";
import FAQ from "./components/FAQ";
import ReservationForm from "./components/ReservationForm";
import Location from "./components/Location";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-brand-cream dark:bg-brand-dark transition-colors duration-500 overflow-x-hidden selection:bg-brand-accent selection:text-brand-light">

      {/* Premium Sticky Navigation */}
      <Navbar />

      <main>
        {/* Cinematic Entry Section */}
        <Hero />

        {/* About Editorial Mosaic */}
        <About />

        {/* Categorized Filterable Menu */}
        <Menu />

        {/* Gallery masonry Grid & Lightbox */}
        <Gallery />

        {/* Instagram Interactive Feed */}
        <InstagramFeed />

        {/* Student discounts / Live Acoustic events */}
        <Events />

        {/* Reviews Prominent Stats & Testimonial slider */}
        <Reviews />

        {/* Table Booking Form with instant feedback */}
        <ReservationForm />

        {/* FAQ Voice-Search Block */}
        <FAQ />

        {/* Interactive Google Map Map */}
        <Location />
      </main>

      {/* Structured Info Footer */}
      <Footer />
    </div>
  );
}
