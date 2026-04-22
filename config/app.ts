/**
 * Salonora — Central Application Configuration
 * Edit this file to rebrand the platform.
 */

export const APP_CONFIG = {
  // Brand
  name: "Salonora",
  tagline: "Güzelliğiniz İçin En İyi Salon",
  description:
    "Türkiye'nin en kapsamlı online saç salonu randevu platformu. Yanı başınızdaki en iyi kuaförleri keşfedin ve anında randevu alın.",
  logoText: "Salonora",

  // Contact
  contactEmail: "destek@salonora.com",
  contactPhone: "+90 850 000 0000",
  address: "İstanbul, Türkiye",

  // Social
  social: {
    instagram: "https://instagram.com/salonora",
    twitter: "https://twitter.com/salonora",
    facebook: "https://facebook.com/salonora",
    youtube: "https://youtube.com/@salonora",
  },

  // Defaults
  defaultCity: "İstanbul",
  currency: "TRY",
  currencySymbol: "₺",
  locale: "tr-TR",
  timezone: "Europe/Istanbul",

  // Booking rules
  slotIntervalMinutes: 15,
  maxBookingDaysAhead: 60,
  cancellationWindowHours: 2,

  // Colors (referenced in tailwind config)
  colors: {
    primary: "#C9A96E",       // warm gold
    primaryDark: "#A07850",
    primaryLight: "#E8D5B0",
    accent: "#2C2C2C",
    surface: "#FAFAF8",
    muted: "#F4F1EC",
  },

  // SEO
  siteUrl: "https://salonora.com",
  ogImage: "/og-image.jpg",
} as const;

export type AppConfig = typeof APP_CONFIG;
