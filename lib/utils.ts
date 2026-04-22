import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { APP_CONFIG } from "@/config/app";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat(APP_CONFIG.locale, {
    style: "currency",
    currency: APP_CONFIG.currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes} dk`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m > 0 ? `${h} sa ${m} dk` : `${h} sa`;
}

export function formatDate(date: Date | string): string {
  return new Intl.DateTimeFormat(APP_CONFIG.locale, {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(date));
}

export function formatDateTime(date: Date | string): string {
  return new Intl.DateTimeFormat(APP_CONFIG.locale, {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(date));
}

export function formatTime(date: Date | string): string {
  return new Intl.DateTimeFormat(APP_CONFIG.locale, {
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(date));
}

export function slugify(text: string): string {
  const trMap: Record<string, string> = {
    ç: "c", Ç: "C", ğ: "g", Ğ: "G", ı: "i", İ: "I",
    ö: "o", Ö: "O", ş: "s", Ş: "S", ü: "u", Ü: "U",
  };
  return text
    .replace(/[çÇğĞıİöÖşŞüÜ]/g, (c) => trMap[c] || c)
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function generateTimeSlots(
  openTime: string,
  closeTime: string,
  duration: number,
  intervalMinutes = 15
): string[] {
  const slots: string[] = [];
  const [openH, openM] = openTime.split(":").map(Number);
  const [closeH, closeM] = closeTime.split(":").map(Number);
  const openTotal = openH * 60 + openM;
  const closeTotal = closeH * 60 + closeM;

  for (let t = openTotal; t + duration <= closeTotal; t += intervalMinutes) {
    const h = Math.floor(t / 60).toString().padStart(2, "0");
    const m = (t % 60).toString().padStart(2, "0");
    slots.push(`${h}:${m}`);
  }
  return slots;
}

export function getDayName(dayOfWeek: number): string {
  const days = ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"];
  return days[dayOfWeek];
}

export function getStatusLabel(status: string): string {
  const labels: Record<string, string> = {
    PENDING: "Bekliyor",
    CONFIRMED: "Onaylandı",
    CANCELLED: "İptal Edildi",
    COMPLETED: "Tamamlandı",
    NO_SHOW: "Gelmedi",
  };
  return labels[status] || status;
}

export function getStatusColor(status: string): string {
  const colors: Record<string, string> = {
    PENDING: "bg-amber-100 text-amber-800",
    CONFIRMED: "bg-blue-100 text-blue-800",
    CANCELLED: "bg-red-100 text-red-800",
    COMPLETED: "bg-green-100 text-green-800",
    NO_SHOW: "bg-gray-100 text-gray-600",
  };
  return colors[status] || "bg-gray-100 text-gray-600";
}

export function getSalonStatusLabel(status: string): string {
  const labels: Record<string, string> = {
    DRAFT: "Taslak",
    PENDING_APPROVAL: "Onay Bekliyor",
    ACTIVE: "Yayında",
    SUSPENDED: "Askıya Alındı",
  };
  return labels[status] || status;
}

export function truncate(str: string, maxLength: number): string {
  if (str.length <= maxLength) return str;
  return str.slice(0, maxLength).trimEnd() + "…";
}

export function getRatingStars(rating: number): string {
  return "★".repeat(Math.round(rating)) + "☆".repeat(5 - Math.round(rating));
}

// Generate available time slots for booking
export function getAvailableSlots(
  date: Date,
  salonId: string,
  duration: number
): string[] {
  const dayOfWeek = date.getDay();
  // Standard hours - in production this comes from DB
  const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
  if (dayOfWeek === 0) return []; // Closed Sunday for demo
  const openTime = isWeekend ? "10:00" : "09:00";
  const closeTime = isWeekend ? "18:00" : "20:00";
  
  const slots = generateTimeSlots(openTime, closeTime, duration);
  
  // Simulate some booked slots for demo
  const now = new Date();
  const isToday = date.toDateString() === now.toDateString();
  
  return slots.filter((slot) => {
    if (isToday) {
      const [h, m] = slot.split(":").map(Number);
      const slotMinutes = h * 60 + m;
      const nowMinutes = now.getHours() * 60 + now.getMinutes();
      if (slotMinutes <= nowMinutes + 30) return false;
    }
    // Randomly mark some as unavailable for demo realism
    const hash = (slot.charCodeAt(0) + slot.charCodeAt(3) + date.getDate()) % 7;
    return hash !== 3; // ~85% availability
  });
}
