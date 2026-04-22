import type { Role } from "@/types";

// Demo users for MVP (in production, verify against DB with bcrypt)
export const DEMO_USERS = [
  { id: "user-admin-1", email: "admin@salonora.com", password: "Admin123!", name: "Platform Yöneticisi", role: "ADMIN" as Role },
  { id: "user-owner-1", email: "salon@salonora.com", password: "Salon123!", name: "Elvan Kaya", role: "SALON_OWNER" as Role },
  { id: "user-customer-1", email: "musteri@salonora.com", password: "Musteri123!", name: "Ayşe Tatlı", role: "CUSTOMER" as Role },
];

export function findUser(email: string, password: string) {
  return DEMO_USERS.find(u => u.email === email && u.password === password) ?? null;
}
