import type { Metadata } from "next";
import "./globals.css";
import { APP_CONFIG } from "@/config/app";
import { AuthProvider } from "@/lib/auth-context";
import { AppointmentProvider } from "@/lib/appointment-store";

export const metadata: Metadata = {
  metadataBase: new URL("https://salonora.com"),
  title: {
    default: `${APP_CONFIG.name} — ${APP_CONFIG.tagline}`,
    template: `%s | ${APP_CONFIG.name}`,
  },
  description: APP_CONFIG.description,
  keywords: ["kuaför", "saç salonu", "online randevu", "güzellik salonu"],
  openGraph: {
    type: "website",
    locale: "tr_TR",
    siteName: APP_CONFIG.name,
    title: `${APP_CONFIG.name} — ${APP_CONFIG.tagline}`,
    description: APP_CONFIG.description,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="min-h-screen bg-sand-50 antialiased">
        <AuthProvider>
          <AppointmentProvider>
            {children}
          </AppointmentProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
