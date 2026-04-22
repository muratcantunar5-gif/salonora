"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, Calendar, Scissors, Users, Clock,
  Star, Settings, Image, BarChart2, LogOut, Menu, X, ChevronLeft
} from "lucide-react";
import { APP_CONFIG } from "@/config/app";
import { useAuth } from "@/lib/auth-context";
import { cn } from "@/lib/utils";
import { useState } from "react";

const navItems = [
  { href: "/panel", label: "Genel Bakış", icon: LayoutDashboard, exact: true },
  { href: "/panel/randevular", label: "Randevular", icon: Calendar },
  { href: "/panel/hizmetler", label: "Hizmetler", icon: Scissors },
  { href: "/panel/personel", label: "Personel", icon: Users },
  { href: "/panel/calisma-saatleri", label: "Çalışma Saatleri", icon: Clock },
  { href: "/panel/yorumlar", label: "Yorumlar", icon: Star },
  { href: "/panel/profil", label: "Salon Profili", icon: Settings },
];

export default function SalonPanelLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { logout } = useAuth();

  return (
    <div className="min-h-screen bg-sand-50 flex">
      {/* Sidebar */}
      <aside className={cn(
        "fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-sand-200 flex flex-col transition-transform duration-300",
        "lg:translate-x-0 lg:static lg:z-auto",
        sidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        {/* Logo */}
        <div className="p-5 border-b border-sand-100">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 gradient-gold rounded-lg flex items-center justify-center">
              <span className="text-white font-display font-bold text-sm">S</span>
            </div>
            <span className="font-display font-semibold text-lg text-accent">{APP_CONFIG.logoText}</span>
          </Link>
          <div className="mt-2">
            <p className="text-xs text-sand-400">Salon Paneli</p>
            <p className="text-sm font-semibold text-accent mt-0.5">Elvan Güzellik Salonu</p>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const active = item.exact ? pathname === item.href : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all",
                  active
                    ? "bg-primary-500 text-white shadow-gold"
                    : "text-sand-600 hover:bg-sand-50 hover:text-accent"
                )}
              >
                <item.icon className="w-4.5 h-4.5 flex-shrink-0" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Bottom */}
        <div className="p-3 border-t border-sand-100 space-y-1">
          <Link href="/" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-sand-500 hover:bg-sand-50 hover:text-accent transition-colors">
            <ChevronLeft className="w-4 h-4" /> Siteye Dön
          </Link>
          <button onClick={() => { logout(); window.location.href = "/"; }} className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-red-500 hover:bg-red-50 transition-colors w-full text-left">
              <LogOut className="w-4 h-4" /> Çıkış Yap
            </button>
        </div>
      </aside>

      {/* Overlay */}
      {sidebarOpen && <div className="fixed inset-0 bg-black/40 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />}

      {/* Main */}
      <div className="flex-1 min-w-0">
        {/* Top bar */}
        <div className="sticky top-0 z-30 bg-white border-b border-sand-200 px-4 py-3 flex items-center gap-3 lg:hidden">
          <button onClick={() => setSidebarOpen(true)} className="btn-ghost p-2">
            <Menu className="w-5 h-5" />
          </button>
          <span className="font-semibold text-accent">Salon Paneli</span>
        </div>
        <main className="p-4 md:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
