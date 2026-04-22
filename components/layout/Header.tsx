"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Menu, X, ChevronDown, User, LogOut, LayoutDashboard, Heart, Calendar, Settings } from "lucide-react";
import { APP_CONFIG } from "@/config/app";
import { useAuth } from "@/lib/auth-context";
import { cn } from "@/lib/utils";

export default function Header({ user: _userProp }: { user?: unknown }) {
  const router = useRouter();
  const { user, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLogout = () => {
    logout();
    setUserMenuOpen(false);
    setMobileOpen(false);
    router.push("/");
    router.refresh();
  };

  const getDashboardLink = () => {
    if (user?.role === "ADMIN") return "/admin";
    if (user?.role === "SALON_OWNER") return "/panel";
    return "/hesabim";
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-white/95 backdrop-blur-sm shadow-soft border-b border-sand-100"
          : "bg-white/90 backdrop-blur-sm"
      )}
    >
      <div className="container-app">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 gradient-gold rounded-lg flex items-center justify-center shadow-gold">
              <span className="text-white font-display font-bold text-sm">S</span>
            </div>
            <span className="font-display font-semibold text-xl text-accent group-hover:text-primary-600 transition-colors">
              {APP_CONFIG.logoText}
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/salonlar" className="nav-link">Salonları Keşfet</Link>
            <Link href="/hakkimizda" className="nav-link">Hakkımızda</Link>
            <Link href="/iletisim" className="nav-link">İletişim</Link>
          </nav>

          {/* Right actions */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2 btn-secondary btn-sm"
                >
                  <div className="w-6 h-6 gradient-gold rounded-full flex items-center justify-center">
                    <span className="text-white text-xs font-semibold">
                      {user.name?.[0]?.toUpperCase() || "U"}
                    </span>
                  </div>
                  <span className="text-sm font-medium">{user.name?.split(" ")[0]}</span>
                  <ChevronDown className="w-4 h-4 text-sand-500" />
                </button>

                {userMenuOpen && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setUserMenuOpen(false)} />
                    <div className="absolute right-0 top-full mt-2 w-52 bg-white rounded-2xl shadow-medium border border-sand-100 py-2 z-20 animate-fade-up">
                      <div className="px-4 py-3 border-b border-sand-100">
                        <p className="text-sm font-medium text-accent">{user.name}</p>
                        <p className="text-xs text-sand-500 mt-0.5">{user.email}</p>
                        <p className="text-xs text-primary-600 mt-0.5 font-medium">
                          {user.role === "ADMIN" ? "Admin" : user.role === "SALON_OWNER" ? "Salon Sahibi" : "Müşteri"}
                        </p>
                      </div>
                      <Link href={getDashboardLink()} className="flex items-center gap-3 px-4 py-2.5 text-sm text-sand-700 hover:bg-sand-50 transition-colors" onClick={() => setUserMenuOpen(false)}>
                        <LayoutDashboard className="w-4 h-4" />
                        {user.role === "ADMIN" ? "Yönetim Paneli" : user.role === "SALON_OWNER" ? "Salon Panelim" : "Hesabım"}
                      </Link>
                      {user.role === "CUSTOMER" && (
                        <>
                          <Link href="/hesabim/randevularim" className="flex items-center gap-3 px-4 py-2.5 text-sm text-sand-700 hover:bg-sand-50 transition-colors" onClick={() => setUserMenuOpen(false)}>
                            <Calendar className="w-4 h-4" /> Randevularım
                          </Link>
                          <Link href="/hesabim/favoriler" className="flex items-center gap-3 px-4 py-2.5 text-sm text-sand-700 hover:bg-sand-50 transition-colors" onClick={() => setUserMenuOpen(false)}>
                            <Heart className="w-4 h-4" /> Favorilerim
                          </Link>
                          <Link href="/hesabim/ayarlar" className="flex items-center gap-3 px-4 py-2.5 text-sm text-sand-700 hover:bg-sand-50 transition-colors" onClick={() => setUserMenuOpen(false)}>
                            <Settings className="w-4 h-4" /> Ayarlar
                          </Link>
                        </>
                      )}
                      <div className="border-t border-sand-100 mt-1 pt-1">
                        <button onClick={handleLogout} className="flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors w-full text-left">
                          <LogOut className="w-4 h-4" /> Çıkış Yap
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <>
                <Link href="/giris" className="btn-secondary btn-sm">
                  <User className="w-4 h-4" /> Giriş Yap
                </Link>
                <Link href="/kayit" className="btn-primary btn-sm">Üye Ol</Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <button className="md:hidden btn-ghost p-2" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Menü">
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-sand-100 bg-white shadow-medium">
          <nav className="container-app py-4 flex flex-col gap-1">
            <Link href="/salonlar" className="nav-link py-3 border-b border-sand-50" onClick={() => setMobileOpen(false)}>Salonları Keşfet</Link>
            <Link href="/hakkimizda" className="nav-link py-3 border-b border-sand-50" onClick={() => setMobileOpen(false)}>Hakkımızda</Link>
            <Link href="/iletisim" className="nav-link py-3 border-b border-sand-50" onClick={() => setMobileOpen(false)}>İletişim</Link>
            <div className="flex gap-3 pt-3">
              {user ? (
                <>
                  <Link href={getDashboardLink()} className="btn-primary flex-1 justify-center" onClick={() => setMobileOpen(false)}>
                    Panelim
                  </Link>
                  <button onClick={handleLogout} className="btn-secondary flex-1 justify-center text-red-600 hover:bg-red-50">
                    Çıkış Yap
                  </button>
                </>
              ) : (
                <>
                  <Link href="/giris" className="btn-secondary flex-1 justify-center" onClick={() => setMobileOpen(false)}>Giriş Yap</Link>
                  <Link href="/kayit" className="btn-primary flex-1 justify-center" onClick={() => setMobileOpen(false)}>Üye Ol</Link>
                </>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
