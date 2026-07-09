"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Users, Clock, MessageSquare, ShieldCheck, CheckCircle2 } from "lucide-react";
import confetti from "canvas-confetti";

export default function ReservationForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    date: "",
    time: "",
    guests: "2",
    request: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.date || !formData.time) {
      const errorMessage = "Please fill in all required fields.";
      const nativeEvent = e.nativeEvent as SubmitEvent;
      if (nativeEvent.agentInvoked && nativeEvent.respondWith) {
        nativeEvent.respondWith(Promise.resolve({ success: false, message: errorMessage }));
      } else {
        alert(errorMessage);
      }
      return;
    }

    setIsSubmitting(true);

    const bookingPromise = (async () => {
      // Simulate backend response
      await new Promise((resolve) => setTimeout(resolve, 1500));
      return {
        success: true,
        message: `Successfully booked a table for ${formData.guests} guests under ${formData.name} on ${formData.date} at ${formData.time}.`,
      };
    })();

    const nativeEvent = e.nativeEvent as SubmitEvent;
    if (nativeEvent.agentInvoked && nativeEvent.respondWith) {
      nativeEvent.respondWith(bookingPromise);
    }

    try {
      await bookingPromise;
      setIsSubmitting(false);
      setIsSuccess(true);

      // Trigger confetti celebrating reservation
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.7 }
      });
    } catch {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="reservation" className="py-24 sm:py-32 bg-brand-cream dark:bg-brand-charcoal text-brand-dark dark:text-brand-light relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">

        {/* Left Column Text & USP */}
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-brand-accent block">
              SECURE YOUR SPACE
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-black tracking-tight leading-none text-brand-dark dark:text-brand-light">
              Reserve a <span className="text-brand-gold">Table</span>
            </h2>
            <p className="text-sm sm:text-base text-brand-muted leading-relaxed">
              Plan your family dinner, student reunion, or quiet work-session with Bangalore Express. Booking online is simple, secure, and receives instant text-and-email confirmation status.
            </p>
          </div>

          <div className="space-y-4 pt-4 border-t border-brand-dark/5 dark:border-white/5">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-brand-accent/5 dark:bg-brand-accent/20 rounded-full text-brand-accent">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-sm font-extrabold text-brand-dark dark:text-brand-light uppercase tracking-wider">Instant Confirmation</h4>
                <p className="text-xs text-brand-muted leading-relaxed">Your request is logged directly in our host manager instantly.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="p-2 bg-brand-accent/5 dark:bg-brand-accent/20 rounded-full text-brand-accent">
                <Calendar className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-sm font-extrabold text-brand-dark dark:text-brand-light uppercase tracking-wider">Flexible Cancellation</h4>
                <p className="text-xs text-brand-muted leading-relaxed">Need to adjust plans? Easily change or cancel by calling us up to 30 mins prior.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column Reservation Form */}
        <div className="lg:col-span-7 bg-white dark:bg-brand-dark border border-brand-dark/5 dark:border-white/5 p-8 sm:p-12 shadow-2xl relative min-h-[480px] flex flex-col justify-center">
          <AnimatePresence mode="wait">
            {!isSuccess ? (
              <motion.form
                key="booking-form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="space-y-6"
                toolname="bookTable"
                tooldescription="Allows AI agents and users to instantly reserve a table online at Bangalore Express restaurant."
                toolautosubmit="true"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name */}
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-xs font-bold uppercase tracking-widest text-brand-dark dark:text-brand-light">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      placeholder="e.g. Rahul Sharma"
                      value={formData.name}
                      onChange={handleChange}
                      toolparamdescription="The full name of the person making the table reservation."
                      className="w-full bg-brand-light dark:bg-brand-charcoal text-brand-dark text-brand-dark dark:text-brand-light px-4 py-3 border border-brand-dark/10 dark:border-white/10 rounded-none focus:outline-none focus:border-brand-gold text-sm transition-all"
                    />
                  </div>

                  {/* Phone */}
                  <div className="space-y-2">
                    <label htmlFor="phone" className="text-xs font-bold uppercase tracking-widest text-brand-dark dark:text-brand-light">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      placeholder="e.g. 082491 33722"
                      value={formData.phone}
                      onChange={handleChange}
                      toolparamdescription="A valid phone number to send instant confirmation text and updates."
                      className="w-full bg-brand-light dark:bg-brand-charcoal text-brand-dark text-brand-dark dark:text-brand-light px-4 py-3 border border-brand-dark/10 dark:border-white/10 rounded-none focus:outline-none focus:border-brand-gold text-sm transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  {/* Date */}
                  <div className="space-y-2">
                    <label htmlFor="date" className="text-xs font-bold uppercase tracking-widest text-brand-dark dark:text-brand-light flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-brand-gold" />
                      Date *
                    </label>
                    <input
                      type="date"
                      id="date"
                      name="date"
                      required
                      value={formData.date}
                      onChange={handleChange}
                      toolparamdescription="The date of the table booking."
                      className="w-full bg-brand-light dark:bg-brand-charcoal text-brand-dark text-brand-dark dark:text-brand-light px-4 py-3 border border-brand-dark/10 dark:border-white/10 rounded-none focus:outline-none focus:border-brand-gold text-xs sm:text-sm transition-all"
                    />
                  </div>

                  {/* Time */}
                  <div className="space-y-2">
                    <label htmlFor="time" className="text-xs font-bold uppercase tracking-widest text-brand-dark dark:text-brand-light flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-brand-gold" />
                      Time *
                    </label>
                    <input
                      type="time"
                      id="time"
                      name="time"
                      required
                      value={formData.time}
                      onChange={handleChange}
                      toolparamdescription="The preferred dining time (hours and minutes)."
                      className="w-full bg-brand-light dark:bg-brand-charcoal text-brand-dark text-brand-dark dark:text-brand-light px-4 py-3 border border-brand-dark/10 dark:border-white/10 rounded-none focus:outline-none focus:border-brand-gold text-xs sm:text-sm transition-all"
                    />
                  </div>

                  {/* Guests size */}
                  <div className="space-y-2">
                    <label htmlFor="guests" className="text-xs font-bold uppercase tracking-widest text-brand-dark dark:text-brand-light flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-brand-gold" />
                      Guests *
                    </label>
                    <select
                      id="guests"
                      name="guests"
                      value={formData.guests}
                      onChange={handleChange}
                      toolparamdescription="Total number of guests, which can be 1, 2, 3, 4, 5, 6, 7, 8, or 9+."
                      className="w-full bg-brand-light dark:bg-brand-charcoal text-brand-dark text-brand-dark dark:text-brand-light px-4 py-3 border border-brand-dark/10 dark:border-white/10 rounded-none focus:outline-none focus:border-brand-gold text-sm transition-all"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8, "9+"].map((num) => (
                        <option key={num} value={num}>
                          {num} {num === 1 ? "Person" : "People"}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Special Requests */}
                <div className="space-y-2">
                  <label htmlFor="request" className="text-xs font-bold uppercase tracking-widest text-brand-dark dark:text-brand-light flex items-center gap-1.5">
                    <MessageSquare className="w-3.5 h-3.5 text-brand-gold" />
                    Special Requests (Optional)
                  </label>
                  <textarea
                    id="request"
                    name="request"
                    rows={3}
                    placeholder="e.g. Birthday celebration, request breezy outdoor terrace seating"
                    value={formData.request}
                    onChange={handleChange}
                    toolparamdescription="Any custom special requests or preferences, such as birthday celebration or outdoor terrace seating."
                    className="w-full bg-brand-light dark:bg-brand-charcoal text-brand-dark text-brand-dark dark:text-brand-light px-4 py-3 border border-brand-dark/10 dark:border-white/10 rounded-none focus:outline-none focus:border-brand-gold text-sm transition-all resize-none"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-brand-accent hover:bg-brand-accentHover text-brand-light py-4 text-xs font-bold uppercase tracking-widest transition-all duration-300 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Locking in Your Table...
                    </>
                  ) : (
                    "Confirm Booking"
                  )}
                </button>
              </motion.form>
            ) : (
              <motion.div
                key="booking-success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="text-center space-y-6 py-12"
              >
                <div className="flex justify-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: "spring", stiffness: 300, damping: 15 }}
                  >
                    <CheckCircle2 className="w-20 h-20 text-brand-gold" />
                  </motion.div>
                </div>

                <div className="space-y-2">
                  <h3 className="font-display text-2xl sm:text-3xl font-black text-brand-dark dark:text-brand-light">
                    Reservation Confirmed!
                  </h3>
                  <p className="text-sm text-brand-muted max-w-md mx-auto leading-relaxed">
                    Thank you, <strong className="text-brand-dark dark:text-brand-light font-bold">{formData.name}</strong>. Your table for <strong className="text-brand-dark dark:text-brand-light font-bold">{formData.guests} guests</strong> is locked in on <span className="text-brand-gold font-bold">{formData.date}</span> at <span className="text-brand-gold font-bold">{formData.time}</span>.
                  </p>
                </div>

                <div className="pt-6">
                  <button
                    onClick={() => {
                      setIsSuccess(false);
                      setFormData({
                        name: "",
                        phone: "",
                        date: "",
                        time: "",
                        guests: "2",
                        request: "",
                      });
                    }}
                    className="bg-transparent hover:bg-brand-dark/5 dark:hover:bg-white/5 border border-brand-dark/10 dark:border-white/10 text-brand-dark dark:text-brand-light text-xs font-bold uppercase tracking-widest px-8 py-3 transition-colors"
                  >
                    Book Another Table
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
