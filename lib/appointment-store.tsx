"use client";

import { createContext, useContext, useState, useEffect, ReactNode, useCallback } from "react";

export interface BookedAppointment {
  id: string;
  salonId: string;
  salonSlug: string;
  salonName: string;
  staffId: string | null;
  staffName: string | null;
  services: { id: string; name: string; price: number; duration: number }[];
  date: string;
  time: string;
  totalPrice: number;
  totalDuration: number;
  status: "PENDING" | "CONFIRMED" | "CANCELLED" | "COMPLETED" | "NO_SHOW";
  guestName: string;
  guestPhone: string;
  guestEmail: string;
  notes: string;
  createdAt: string;
}

// ── Pure localStorage helpers (no React, always synchronous) ─────────────────
const KEY = "salonora_appts";

export function readAllFromStorage(): BookedAppointment[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as BookedAppointment[]) : [];
  } catch { return []; }
}

function writeAllToStorage(appts: BookedAppointment[]) {
  if (typeof window === "undefined") return;
  try { localStorage.setItem(KEY, JSON.stringify(appts)); } catch {}
}

// Seed data so panels aren't empty before any booking
const todayStr = () => new Date().toISOString().split("T")[0];

function getSeedAppointments(): BookedAppointment[] {
  const t = todayStr();
  return [
    {
      id: "seed-s1-1", salonId: "salon-1", salonSlug: "elvan-guzellik-salonu-istanbul", salonName: "Elvan Güzellik Salonu",
      staffId: "staff-1-1", staffName: "Elif Kaya",
      services: [{ id: "svc-1-1", name: "Saç Kesimi", price: 250, duration: 45 }],
      date: t, time: "10:00", totalPrice: 250, totalDuration: 45, status: "CONFIRMED",
      guestName: "Ayşe Yılmaz", guestPhone: "0532 100 20 30", guestEmail: "", notes: "", createdAt: new Date().toISOString(),
    },
    {
      id: "seed-s1-2", salonId: "salon-1", salonSlug: "elvan-guzellik-salonu-istanbul", salonName: "Elvan Güzellik Salonu",
      staffId: "staff-1-2", staffName: "Meryem Arslan",
      services: [{ id: "svc-1-4", name: "Ombre", price: 750, duration: 120 }],
      date: t, time: "13:00", totalPrice: 750, totalDuration: 120, status: "PENDING",
      guestName: "Fatma Demir", guestPhone: "0533 200 30 40", guestEmail: "", notes: "İlk kez ombre", createdAt: new Date().toISOString(),
    },
    {
      id: "seed-s2-1", salonId: "salon-2", salonSlug: "milano-kuafor-nisantasi", salonName: "Milano Kuaför",
      staffId: "staff-2-1", staffName: "Can Yıldız",
      services: [{ id: "svc-2-3", name: "Balayage", price: 900, duration: 120 }],
      date: t, time: "11:00", totalPrice: 900, totalDuration: 120, status: "PENDING",
      guestName: "Selin Kara", guestPhone: "0534 300 40 50", guestEmail: "", notes: "", createdAt: new Date().toISOString(),
    },
    {
      id: "seed-s3-1", salonId: "salon-3", salonSlug: "anka-kuafor-ankara", salonName: "Anka Kuaför",
      staffId: "staff-3-1", staffName: "Ahmet Şahin",
      services: [{ id: "svc-3-3", name: "Sakal Tıraşı", price: 120, duration: 30 }],
      date: t, time: "09:30", totalPrice: 120, totalDuration: 30, status: "CONFIRMED",
      guestName: "Kemal Demir", guestPhone: "0535 111 22 33", guestEmail: "", notes: "", createdAt: new Date().toISOString(),
    },
    {
      id: "seed-s4-1", salonId: "salon-4", salonSlug: "deniz-kuafor-izmir", salonName: "Deniz Kuaför",
      staffId: "staff-4-1", staffName: "Deniz Akay",
      services: [{ id: "svc-4-4", name: "Ombre", price: 700, duration: 120 }],
      date: t, time: "14:00", totalPrice: 700, totalDuration: 120, status: "PENDING",
      guestName: "Zehra Şahin", guestPhone: "0536 222 33 44", guestEmail: "", notes: "", createdAt: new Date().toISOString(),
    },
    {
      id: "seed-s8-1", salonId: "salon-8", salonSlug: "lux-hair-salon-istanbul-kadikoy", salonName: "Lux Hair Salon",
      staffId: "staff-8-1", staffName: "Lara Aydın",
      services: [{ id: "svc-8-5", name: "Gelin Başı", price: 1800, duration: 150 }],
      date: t, time: "09:00", totalPrice: 1800, totalDuration: 150, status: "CONFIRMED",
      guestName: "Serra Yıldız", guestPhone: "0535 400 50 60", guestEmail: "serra@email.com", notes: "Düğün", createdAt: new Date().toISOString(),
    },
  ];
}

/** Ensure seeds are in storage (only on first ever load) */
function ensureSeeds() {
  const existing = readAllFromStorage();
  if (existing.length > 0) return; // already has data
  writeAllToStorage(getSeedAppointments());
}

// ── Public API (no React needed) ─────────────────────────────────────────────
/** Create a new appointment and immediately persist to localStorage */
export function createAppointment(
  data: Omit<BookedAppointment, "id" | "createdAt" | "status">
): BookedAppointment {
  const newAppt: BookedAppointment = {
    ...data,
    id: `appt-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    status: "PENDING",
    createdAt: new Date().toISOString(),
  };
  const all = readAllFromStorage();
  writeAllToStorage([newAppt, ...all]);
  // Emit storage event so panel on same tab also updates
  window.dispatchEvent(new StorageEvent("storage", { key: KEY }));
  return newAppt;
}

export function setAppointmentStatus(id: string, status: BookedAppointment["status"]) {
  const all = readAllFromStorage().map(a => a.id === id ? { ...a, status } : a);
  writeAllToStorage(all);
  window.dispatchEvent(new StorageEvent("storage", { key: KEY }));
}

// ── React Context (for components that need reactive updates) ─────────────────
interface AppointmentContextType {
  appointments: BookedAppointment[];
  addAppointment: (data: Omit<BookedAppointment, "id" | "createdAt" | "status">) => BookedAppointment;
  updateStatus: (id: string, status: BookedAppointment["status"]) => void;
  getSalonAppointments: (salonId: string) => BookedAppointment[];
  refresh: () => void;
}

const Ctx = createContext<AppointmentContextType>({
  appointments: [],
  addAppointment: () => ({} as BookedAppointment),
  updateStatus: () => {},
  getSalonAppointments: () => [],
  refresh: () => {},
});

export function AppointmentProvider({ children }: { children: ReactNode }) {
  const [appointments, setAppointments] = useState<BookedAppointment[]>([]);

  const load = useCallback(() => {
    ensureSeeds();
    setAppointments(readAllFromStorage());
  }, []);

  // Load on mount
  useEffect(() => { load(); }, [load]);

  // Listen for storage changes (same tab via dispatchEvent OR cross-tab)
  useEffect(() => {
    const handler = (e: StorageEvent) => {
      if (!e.key || e.key === KEY) load();
    };
    window.addEventListener("storage", handler);
    return () => window.removeEventListener("storage", handler);
  }, [load]);

  const addAppointment = useCallback(
    (data: Omit<BookedAppointment, "id" | "createdAt" | "status">): BookedAppointment => {
      const appt = createAppointment(data);
      load(); // immediately re-read storage → update state
      return appt;
    },
    [load]
  );

  const updateStatus = useCallback((id: string, status: BookedAppointment["status"]) => {
    setAppointmentStatus(id, status);
    load();
  }, [load]);

  const getSalonAppointments = useCallback(
    (salonId: string) => appointments.filter(a => a.salonId === salonId),
    [appointments]
  );

  return (
    <Ctx.Provider value={{ appointments, addAppointment, updateStatus, getSalonAppointments, refresh: load }}>
      {children}
    </Ctx.Provider>
  );
}

export function useAppointments() {
  return useContext(Ctx);
}
