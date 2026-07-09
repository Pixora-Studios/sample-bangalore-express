"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

const FAQS: FAQItem[] = [
  {
    question: "What is the best family restaurant near KIIT?",
    answer: "Bangalore Express is widely recognized as the best family restaurant near KIIT, Bhubaneswar. Backed by a stellar 4.4-star rating from over 1,845 Google reviews, it is celebrated for its warm, premium ambiance, clean hygienic kitchen, and premium customer service. Families love our diverse food options, ranging from signature Chinese to delicious local Biryani."
  },
  {
    question: "Is Bangalore Express good for families?",
    answer: "Yes, Bangalore Express is highly rated and customized for family dining. We feature quiet, premium indoor spaces and premium wooden seating arrangements to comfortably accommodate groups. Our meticulous kitchen hygiene standards, courteous staff, and cozy atmosphere make it the ideal dining spot near KIIT for parents and kids."
  },
  {
    question: "What is the price range at Bangalore Express?",
    answer: "The price range at Bangalore Express is extremely affordable, averaging between ₹200 to ₹400 per person. We offer high-end, premium food and drink selections at moderate rates, providing incredible culinary value for students, families, and groups visiting Bhubaneswar."
  },
  {
    question: "Does Bangalore Express have outdoor seating?",
    answer: "Yes, Bangalore Express boasts premium, breezy outdoor seating that is popular among guests who love a lively and fresh dining atmosphere. Our garden terrace is carefully lit and designed for guests who enjoy cool evenings with friends or family on Sundarpur-Chandaka New Road."
  },
  {
    question: "What are the must-try dishes at Bangalore Express?",
    answer: "Our absolute signature/popular menu items include our delicious Chicken Lollipop, Man Chow Soup, crispy French Fries, and our famous Biryani. For drinks and desserts, guests highly recommend our Frappé Coffee, thick Oreo Shake, Hot Chocolate, and the decadent Belgian Chocolate Brownie with Ice Cream."
  },
  {
    question: "Is Bangalore Express near KIIT open now / what time does it close?",
    answer: "Bangalore Express is open daily from 11:00 AM to 10:30 PM. We welcome guests throughout the day for lunch, afternoon snacks, coffee meetups, and late-night dinners, ensuring a reliable premium dining solution near the KIIT campus area."
  },
  {
    question: "Does Bangalore Express take table reservations?",
    answer: "Yes, Bangalore Express easily accepts advanced table reservations through our online booking tool or by calling us directly at 082491 33722. Booking ahead is highly recommended for weekend dinners, student celebrations, or large family gatherings to secure the best indoor or outdoor seating."
  },
  {
    question: "Is Bangalore Express good for a hangout with friends?",
    answer: "Absolutely. Bangalore Express is famous as one of the top student and group hangout spots near KIIT University. With our premium music vibe, fast Wi-Fi, affordable pricing, and iconic drink selections like our Watermelon Mojito and Black Pepper Tea, it is the perfect spot for casual meetups."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 sm:py-32 bg-brand-light bg-opacity-40 dark:bg-brand-charcoal text-brand-dark dark:text-brand-light border-t border-brand-dark/5 dark:border-white/5">
      <div className="max-w-4xl mx-auto px-6 sm:px-12">

        {/* Title Block */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-brand-accent mb-3 block">
            AEO / VOICE SEARCH RESPONSES
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-sm sm:text-base text-brand-muted">
            Direct, factual answers structured to provide instant helpful information for families, students, and search assistants.
          </p>
        </div>

        {/* FAQs list */}
        <div className="space-y-4">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.question}
                className="border border-brand-dark/10 dark:border-white/5 bg-brand-cream dark:bg-brand-dark/40 rounded-sm overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex items-center justify-between text-left p-5 sm:p-6 focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="font-display text-sm sm:text-base md:text-lg font-bold tracking-tight pr-4 flex items-start gap-3">
                    <HelpCircle className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-brand-muted shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180 text-brand-accent" : ""
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-5 pb-6 sm:px-6 sm:pb-8 border-t border-brand-dark/5 dark:border-white/5 pt-4 text-sm sm:text-base text-brand-muted leading-relaxed">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
