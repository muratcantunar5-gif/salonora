"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Calendar, Heart, Settings, ChevronLeft, LogOut } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const navItems = [
  { href: "/hesabim", label: "Genel Bakış", icon: LayoutDashboard, exact: true },
  { href: "/hesabim/randevularim", label: "Randevularım", icon: Calendar },
  { href: "/hesabim/favoriler", label: "Favorilerim", icon: Heart },
  { href: "/hesabim/ayarlar", label: "Ayarlar", icon: Settings },
];

export default function CustomerLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const router = useRouter();
  return (
    <>
      <Header user={user} />
      <main className="pt-16 md:pt-18 min-h-screen bg-sand-50">
        <div className="container-app py-8">
          <div className="grid lg:grid-cols-4 gap-6">
            {/* Sidebar */}
            <aside className="lg:col-span-1">
              <div className="card p-4">
                {/* Profile */}
                <div className="flex items-center gap-3 pb-4 mb-4 border-b border-sand-100">
                  <div className="w-12 h-12 gradient-gold rounded-xl flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold text-lg">A</span>
                  </div>
                  <div>
                    <p className="font-semibold text-accent">Ayşe Tatlı</p>
                    <p className="text-xs text-sand-400">musteri@salonora.com</p>
                  </div>
                </div>
                <nav className="space-y-1">
                  {navItems.map((item) => {
                    const active = item.exact ? pathname === item.href : pathname.startsWith(item.href);
                    return (
                      <Link key={item.href} href={item.href}
                        className={cn(
                          "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all",
                          active ? "bg-primary-500 text-white shadow-gold" : "text-sand-600 hover:bg-sand-50 hover:text-accent"
                        )}>
                        <item.icon className="w-4 h-4 flex-shrink-0" />
                        {item.label}
                      </Link>
                    );
                  })}
                </nav>
                <div className="mt-4 pt-4 border-t border-sand-100">
                  <Link href="/" className="flex items-center gap-2 text-sm text-sand-400 hover:text-accent transition-colors">
                    <ChevronLeft className="w-4 h-4" /> Anasayfaya Dön
                  </Link>
                </div>
              </div>
            </aside>
            <div className="lg:col-span-3">{children}</div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
