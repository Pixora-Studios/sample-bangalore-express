import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const sansFont = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

const displayFont = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Bangalore Express | Best Family Restaurant & Cafe Near KIIT, Bhubaneswar",
  description:
    "Discover Bangalore Express, rated 4.4★ (1,845 reviews). The best family restaurant and cafe near KIIT, Bhubaneswar on Sundarpur-Chandaka New Road. Enjoy premium Chinese starters, local Biryani, French Fries, Chicken Lollipops, and Frappé Coffee. Dine-in, drive-through & delivery.",
  keywords: [
    "best family restaurant near KIIT",
    "best cafe near KIIT",
    "Chinese restaurant Bhubaneswar",
    "cafe Patharagadia",
    "restaurant Sundarpur Chandaka Road",
    "hangout spot near KIIT",
    "family restaurant Bhubaneswar Odisha",
    "Bangalore Express Bhubaneswar",
  ],
  metadataBase: new URL("https://bangalore-express.pixorastudios.com"), // Placeholder canonical root
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Bangalore Express | Best Family Restaurant & Cafe Near KIIT, Bhubaneswar",
    description:
      "Premium dining & cozy modern hangout spot near KIIT. Rated 4.4★ by 1,840+ reviews. Exceptional hygiene, outdoor seating, and signature Chinese.",
    url: "https://bangalore-express.pixorastudios.com",
    siteName: "Bangalore Express",
    images: [
      {
        url: "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&q=80&w=1200",
        width: 1200,
        height: 630,
        alt: "Premium interior and dining ambience at Bangalore Express near KIIT Bhubaneswar",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bangalore Express | Best Family Restaurant & Cafe Near KIIT, Bhubaneswar",
    description:
      "Premium dining & cozy modern hangout spot near KIIT. Rated 4.4★ by 1,840+ reviews. Exceptional hygiene, outdoor seating, and signature Chinese.",
    images: ["https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&q=80&w=1200"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Rich JSON-LD Schemas definitions
  const restaurantSchema = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "name": "Bangalore Express",
    "image": "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&q=80&w=1200",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "KIIT, Sundarpur-Chandaka New Road, Patharagadia",
      "addressLocality": "Bhubaneswar",
      "addressRegion": "Odisha",
      "postalCode": "751024",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "20.351897",
      "longitude": "85.801041"
    },
    "url": "https://bangalore-express.pixorastudios.com",
    "telephone": "082491 33722",
    "priceRange": "₹200–400",
    "servesCuisine": ["Chinese", "Cafe", "Indian", "Desserts", "Beverages"],
    "acceptsReservations": "Yes",
    "hasMap": "https://maps.google.com/?q=Bangalore+Express+KIIT+Bhubaneswar",
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.4",
      "reviewCount": "1845",
      "bestRating": "5",
      "worstRating": "1"
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday"
      ],
      "opens": "11:00",
      "closes": "22:30"
    }
  };

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Bangalore Express",
    "image": "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&q=80&w=1200",
    "telephone": "082491 33722",
    "priceRange": "₹200–400",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "KIIT, Sundarpur-Chandaka New Road, Patharagadia",
      "addressLocality": "Bhubaneswar",
      "addressRegion": "Odisha",
      "postalCode": "751024",
      "addressCountry": "IN"
    }
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What is the best family restaurant near KIIT?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Bangalore Express is widely recognized as the best family restaurant near KIIT, Bhubaneswar. Backed by a stellar 4.4-star rating from over 1,845 Google reviews, it is celebrated for its warm, premium ambiance, clean hygienic kitchen, and premium customer service. Families love our diverse food options, ranging from signature Chinese to delicious local Biryani."
        }
      },
      {
        "@type": "Question",
        "name": "Is Bangalore Express good for families?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, Bangalore Express is highly rated and customized for family dining. We feature quiet, premium indoor spaces and premium wooden seating arrangements to comfortably accommodate groups. Our meticulous kitchen hygiene standards, courteous staff, and cozy atmosphere make it the ideal dining spot near KIIT for parents and kids."
        }
      },
      {
        "@type": "Question",
        "name": "What is the price range at Bangalore Express?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The price range at Bangalore Express is extremely affordable, averaging between ₹200 to ₹400 per person. We offer high-end, premium food and drink selections at moderate rates, providing incredible culinary value for students, families, and groups visiting Bhubaneswar."
        }
      },
      {
        "@type": "Question",
        "name": "Does Bangalore Express have outdoor seating?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, Bangalore Express boasts premium, breezy outdoor seating that is popular among guests who love a lively and fresh dining atmosphere. Our garden terrace is carefully lit and designed for guests who enjoy cool evenings with friends or family on Sundarpur-Chandaka New Road."
        }
      },
      {
        "@type": "Question",
        "name": "What are the must-try dishes at Bangalore Express?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Our absolute signature/popular menu items include our delicious Chicken Lollipop, Man Chow Soup, crispy French Fries, and our famous Biryani. For drinks and desserts, guests highly recommend our Frappé Coffee, thick Oreo Shake, Hot Chocolate, and the decadent Belgian Chocolate Brownie with Ice Cream."
        }
      },
      {
        "@type": "Question",
        "name": "Is Bangalore Express near KIIT open now / what time does it close?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Bangalore Express is open daily from 11:00 AM to 10:30 PM. We welcome guests throughout the day for lunch, afternoon snacks, coffee meetups, and late-night dinners, ensuring a reliable premium dining solution near the KIIT campus area."
        }
      },
      {
        "@type": "Question",
        "name": "Does Bangalore Express take table reservations?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, Bangalore Express easily accepts advanced table reservations through our online booking tool or by calling us directly at 082491 33722. Booking ahead is highly recommended for weekend dinners, student celebrations, or large family gatherings to secure the best indoor or outdoor seating."
        }
      },
      {
        "@type": "Question",
        "name": "Is Bangalore Express good for a hangout with friends?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Absolutely. Bangalore Express is famous as one of the top student and group hangout spots near KIIT University. With our premium music vibe, fast Wi-Fi, affordable pricing, and iconic drink selections like our Watermelon Mojito and Black Pepper Tea, it is the perfect spot for casual meetups."
        }
      }
    ]
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://bangalore-express.pixorastudios.com"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Menu",
        "item": "https://bangalore-express.pixorastudios.com#menu"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "Reservation",
        "item": "https://bangalore-express.pixorastudios.com#reservation"
      }
    ]
  };

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* Injecting structured data schemas */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
      </head>
      <body className={`${sansFont.variable} ${displayFont.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
