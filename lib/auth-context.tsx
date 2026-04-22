"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import type { Role } from "@/types";

interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: Role;
  salonId?: string; // hangi salona bağlı
  salonSlug?: string;
}

interface AuthContextType {
  user: AuthUser | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
}

// Her salona özel hesap — email: panel@[slug].com, şifre: Salon123!
// Ek olarak global demo hesaplar
const DEMO_USERS: (AuthUser & { password: string })[] = [
  { id: "user-admin-1",    email: "admin@salonora.com",          password: "Admin123!",   name: "Platform Yöneticisi",  role: "ADMIN" },
  { id: "user-owner-1",   email: "salon@salonora.com",          password: "Salon123!",   name: "Elvan Kaya",           role: "SALON_OWNER", salonId: "salon-1", salonSlug: "elvan-guzellik-salonu-istanbul" },
  { id: "user-customer-1",email: "musteri@salonora.com",        password: "Musteri123!", name: "Ayşe Tatlı",           role: "CUSTOMER" },

  // Salon'a özel hesaplar
  { id: "owner-s1", email: "panel@elvan-guzellik-salonu-istanbul",  password: "Salon123!", name: "Elvan Güzellik",      role: "SALON_OWNER", salonId: "salon-1", salonSlug: "elvan-guzellik-salonu-istanbul" },
  { id: "owner-s2", email: "panel@milano-kuafor-nisantasi",         password: "Salon123!", name: "Milano Kuaför",       role: "SALON_OWNER", salonId: "salon-2", salonSlug: "milano-kuafor-nisantasi" },
  { id: "owner-s3", email: "panel@anka-kuafor-ankara",              password: "Salon123!", name: "Anka Kuaför",         role: "SALON_OWNER", salonId: "salon-3", salonSlug: "anka-kuafor-ankara" },
  { id: "owner-s4", email: "panel@deniz-kuafor-izmir",              password: "Salon123!", name: "Deniz Kuaför",        role: "SALON_OWNER", salonId: "salon-4", salonSlug: "deniz-kuafor-izmir" },
  { id: "owner-s5", email: "panel@prestige-hair-studio-bursa",      password: "Salon123!", name: "Prestige Hair",       role: "SALON_OWNER", salonId: "salon-5", salonSlug: "prestige-hair-studio-bursa" },
  { id: "owner-s6", email: "panel@akdeniz-kuafor-antalya",          password: "Salon123!", name: "Akdeniz Kuaför",      role: "SALON_OWNER", salonId: "salon-6", salonSlug: "akdeniz-kuafor-antalya" },
  { id: "owner-s7", email: "panel@stil-merkezi-tekirdag",           password: "Salon123!", name: "Stil Merkezi",        role: "SALON_OWNER", salonId: "salon-7", salonSlug: "stil-merkezi-tekirdag" },
  { id: "owner-s8", email: "panel@lux-hair-salon-istanbul-kadikoy", password: "Salon123!", name: "Lux Hair Salon",      role: "SALON_OWNER", salonId: "salon-8", salonSlug: "lux-hair-salon-istanbul-kadikoy" },
];

const STORAGE_KEY = "salonora_user";

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  login: async () => ({ success: false }),
  logout: () => {},
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setUser(JSON.parse(stored));
    } catch {}
    setLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    const found = DEMO_USERS.find(u => u.email === email && u.password === password);
    if (!found) return { success: false, error: "E-posta veya şifre hatalı." };
    const { password: _pw, ...userData } = found;
    setUser(userData);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(userData));
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
