"use client";

import { MapPin, Phone, Clock, ArrowUpRight } from "lucide-react";

export default function Location() {
  return (
    <section id="location" className="py-24 sm:py-32 bg-brand-dark text-brand-light relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">

        {/* Left Column Map */}
        <div className="lg:col-span-7 h-[450px] w-full bg-brand-charcoal border border-white/5 relative overflow-hidden group shadow-2xl">
          {/* Real Google Maps Embed of Bhubaneswar Patharagadia New Road area */}
          <iframe
            title="Bangalore Express Google Maps Location near KIIT Patharagadia Bhubaneswar"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3740.7511479836374!2d85.80104100000001!3d20.351897!2m3!1f0!2f0!3f0!3m2!1i1024|2i768|4f13.1!3m3!1m2!1s0x3a1909772bf2ea69%3A0xc3cf3349603f27f0!2sBangalore%20Express!5e0!3m2!1sen!2sin!4v1700000000000"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="filter grayscale contrast-[1.1] invert opacity-80 group-hover:opacity-90 transition-opacity duration-500"
          />
        </div>

        {/* Right Column NAP details */}
        <div className="lg:col-span-5 space-y-10">
          <div className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-brand-accent block">
              FIND US / CONTACT
            </span>
            <h2 className="font-display text-3xl sm:text-4.5xl font-black tracking-tight leading-none">
              Location &amp; <span className="text-brand-gold">Directions</span>
            </h2>
            <p className="text-sm sm:text-base text-brand-muted leading-relaxed">
              Conveniently located near KIIT University on the Sundarpur-Chandaka New Road, Patharagadia. Come visit us for a premium indoor/outdoor experience or lock in drive-through!
            </p>
          </div>

          <div className="space-y-6">
            {/* Address */}
            <div className="flex items-start gap-4">
              <div className="p-3 bg-white/5 border border-white/10 rounded-none text-brand-gold mt-1 shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h4 className="text-xs font-extrabold uppercase tracking-widest text-brand-light/65">
                  Our Address (NAP)
                </h4>
                <p className="text-sm sm:text-base font-semibold leading-relaxed">
                  Bangalore Express, KIIT, Sundarpur-Chandaka New Road, Patharagadia, Bhubaneswar, Odisha 751024
                </p>
                <span className="text-xs text-brand-gold block font-semibold">
                  Plus Code: 9Q7R+W4 Bhubaneswar, Odisha
                </span>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-start gap-4">
              <div className="p-3 bg-white/5 border border-white/10 rounded-none text-brand-gold mt-1 shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h4 className="text-xs font-extrabold uppercase tracking-widest text-brand-light/65">
                  Call Booking (NAP)
                </h4>
                <a
                  href="tel:08249133722"
                  className="text-sm sm:text-base font-bold text-brand-gold hover:text-brand-light transition-colors duration-300 block"
                >
                  082491 33722
                </a>
              </div>
            </div>

            {/* Hours */}
            <div className="flex items-start gap-4">
              <div className="p-3 bg-white/5 border border-white/10 rounded-none text-brand-gold mt-1 shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h4 className="text-xs font-extrabold uppercase tracking-widest text-brand-light/65">
                  Opening Hours
                </h4>
                <p className="text-sm sm:text-base font-semibold leading-relaxed">
                  Open Daily: 11:00 AM – 10:30 PM
                </p>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-white/5">
            <a
              href="https://maps.google.com/?q=Bangalore+Express+KIIT+Bhubaneswar"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-brand-accent hover:bg-brand-accentHover text-brand-light text-xs font-bold uppercase tracking-widest px-6 py-4 transition-all duration-300 hover:scale-105 active:scale-[0.98]"
            >
              Get Google Maps Directions
              <ArrowUpRight className="w-4 h-4 text-brand-gold" />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
