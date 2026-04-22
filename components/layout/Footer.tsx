import Link from "next/link";
import { MapPin, Phone, Mail, ExternalLink } from "lucide-react";
import { APP_CONFIG } from "@/config/app";

const footerLinks = {
  platform: [
    { label: "Salonları Keşfet", href: "/salonlar" },
    { label: "Nasıl Çalışır?", href: "/#nasil-calisir" },
    { label: "Salon Ekle", href: "/iletisim" },
  ],
  legal: [
    { label: "Gizlilik Politikası", href: "/gizlilik-politikasi" },
    { label: "KVKK", href: "/kvkk" },
    { label: "Kullanım Koşulları", href: "/kullanim-kosullari" },
  ],
  company: [
    { label: "Hakkımızda", href: "/hakkimizda" },
    { label: "İletişim", href: "/iletisim" },
    { label: "Sık Sorulan Sorular", href: "/iletisim#sss" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-accent text-white">
      <div className="container-app py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 gradient-gold rounded-lg flex items-center justify-center">
                <span className="text-white font-display font-bold text-sm">S</span>
              </div>
              <span className="font-display font-semibold text-xl">{APP_CONFIG.logoText}</span>
            </Link>
            <p className="text-sand-400 text-sm leading-relaxed max-w-xs">
              {APP_CONFIG.description}
            </p>
            {/* Social */}
            <div className="flex items-center gap-3 mt-6">
              {[
                { href: APP_CONFIG.social.instagram, label: "Instagram" },
                { href: APP_CONFIG.social.twitter, label: "Twitter" },
                { href: APP_CONFIG.social.facebook, label: "Facebook" },
                { href: APP_CONFIG.social.youtube, label: "YouTube" },
              ].map(({ href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-xl bg-white/10 hover:bg-primary-500 flex items-center justify-center transition-all duration-200 text-xs font-bold text-white"
                >
                  {label[0]}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-semibold text-sm text-sand-300 uppercase tracking-wider mb-4">Platform</h3>
            <ul className="space-y-3">
              {footerLinks.platform.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sand-400 hover:text-white text-sm transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-sm text-sand-300 uppercase tracking-wider mb-4">Şirket</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sand-400 hover:text-white text-sm transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-sm text-sand-300 uppercase tracking-wider mb-4">Yasal</h3>
            <ul className="space-y-3">
              {footerLinks.legal.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sand-400 hover:text-white text-sm transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-6 space-y-2">
              <div className="flex items-center gap-2 text-sand-400 text-sm">
                <Phone className="w-3.5 h-3.5 text-primary-400 flex-shrink-0" />
                {APP_CONFIG.contactPhone}
              </div>
              <div className="flex items-center gap-2 text-sand-400 text-sm">
                <Mail className="w-3.5 h-3.5 text-primary-400 flex-shrink-0" />
                {APP_CONFIG.contactEmail}
              </div>
              <div className="flex items-center gap-2 text-sand-400 text-sm">
                <MapPin className="w-3.5 h-3.5 text-primary-400 flex-shrink-0" />
                {APP_CONFIG.address}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container-app py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-sand-500 text-sm">
            © {new Date().getFullYear()} {APP_CONFIG.name}. Tüm hakları saklıdır.
          </p>
          <p className="text-sand-600 text-xs">
            Türkiye&apos;nin Güzellik Randevu Platformu 🌸
          </p>
        </div>
      </div>
    </footer>
  );
}
