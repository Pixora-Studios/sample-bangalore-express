import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        // Apple / Nike premium warm neutral palette with deep red/amber accent
        brand: {
          dark: "#121212",       // Rich matte black
          charcoal: "#1C1C1E",   // Slightly lighter premium black
          light: "#F5F5F7",      // Apple's light gray background
          cream: "#FAF9F6",      // Warm minimalist background
          accent: "#8B1E21",     // Deep maroon nodding to Chinese heritage
          accentHover: "#72181B", // Darker maroon for micro-interaction
          gold: "#D4AF37",       // Warm gold/amber accent for badges/highlights
          goldHover: "#C59B27",
          muted: "#8E8E93"       // Cool/warm gray text
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Georgia", "serif"],
      },
      animation: {
        "ken-burns": "ken-burns 40s ease-in-out infinite alternate",
        "fade-in": "fade-in 1s ease-out forwards",
        "slide-up": "slide-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards",
      },
      keyframes: {
        "ken-burns": {
          "0%": { transform: "scale(1.05) translate(0px, 0px)" },
          "100%": { transform: "scale(1.2) translate(-20px, -10px)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "slide-up": {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      }
    },
  },
  plugins: [],
};
export default config;
