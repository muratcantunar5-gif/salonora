import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: 'class',
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brand - warm gold palette
        primary: {
          DEFAULT: "#C9A96E",
          50: "#FAF5EC",
          100: "#F2E5C8",
          200: "#E8D5B0",
          300: "#DFBE8A",
          400: "#D4AE79",
          500: "#C9A96E",
          600: "#B8955A",
          700: "#A07850",
          800: "#7D5C3B",
          900: "#5A4028",
        },
        // Neutral / surface
        sand: {
          50: "#FAFAF8",
          100: "#F5F3EF",
          200: "#EDE9E3",
          300: "#DDD7CD",
          400: "#C8C0B5",
          500: "#AFA79A",
          600: "#8E8579",
          700: "#6E665B",
          800: "#4D473E",
          900: "#2C2823",
        },
        accent: {
          DEFAULT: "#2C2C2C",
          light: "#4A4A4A",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-playfair)", "Georgia", "serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
      boxShadow: {
        "soft": "0 2px 20px 0 rgba(0,0,0,0.06)",
        "medium": "0 4px 40px 0 rgba(0,0,0,0.10)",
        "strong": "0 8px 60px 0 rgba(0,0,0,0.15)",
        "gold": "0 4px 20px 0 rgba(201,169,110,0.25)",
        "gold-lg": "0 8px 40px 0 rgba(201,169,110,0.30)",
      },
      animation: {
        "fade-up": "fadeUp 0.5s ease forwards",
        "fade-in": "fadeIn 0.3s ease forwards",
        "slide-in": "slideIn 0.4s ease forwards",
        "shimmer": "shimmer 2s infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideIn: {
          "0%": { opacity: "0", transform: "translateX(-20px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "noise": "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.05'/%3E%3C/svg%3E\")",
      },
    },
  },
  plugins: [],
};

export default config;
