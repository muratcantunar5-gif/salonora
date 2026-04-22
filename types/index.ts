export type Role = "ADMIN" | "SALON_OWNER" | "CUSTOMER";
export type AppointmentStatus =
  | "PENDING"
  | "CONFIRMED"
  | "CANCELLED"
  | "COMPLETED"
  | "NO_SHOW";
export type SalonStatus = "DRAFT" | "PENDING_APPROVAL" | "ACTIVE" | "SUSPENDED";

export interface User {
  id: string;
  name: string | null;
  email: string;
  role: Role;
  phone?: string | null;
  image?: string | null;
  createdAt: Date;
}

export interface Salon {
  id: string;
  slug: string;
  name: string;
  status: SalonStatus;
  isVerified: boolean;
  isFeatured: boolean;
  ownerId?: string | null;
  city: string;
  district: string;
  address: string;
  phone: string;
  email?: string | null;
  website?: string | null;
  about?: string | null;
  coverImage?: string | null;
  galleryImages: string[];
  seoTitle?: string | null;
  seoDescription?: string | null;
  avgRating: number;
  reviewCount: number;
  createdAt: Date;
  updatedAt: Date;
  // relations
  services?: Service[];
  staff?: Staff[];
  salonHours?: SalonHour[];
  reviews?: Review[];
}

export interface ServiceCategory {
  id: string;
  salonId: string;
  name: string;
  sortOrder: number;
  services?: Service[];
}

export interface Service {
  id: string;
  salonId: string;
  categoryId?: string | null;
  name: string;
  description?: string | null;
  price: number;
  duration: number;
  prepBuffer: number;
  cleanupBuffer: number;
  isActive: boolean;
  category?: ServiceCategory | null;
}

export interface Staff {
  id: string;
  salonId: string;
  name: string;
  title?: string | null;
  bio?: string | null;
  photo?: string | null;
  isActive: boolean;
  staffServices?: { serviceId: string }[];
  staffHours?: StaffHour[];
}

export interface SalonHour {
  id: string;
  salonId: string;
  dayOfWeek: number;
  isOpen: boolean;
  openTime: string;
  closeTime: string;
}

export interface StaffHour {
  id: string;
  staffId: string;
  dayOfWeek: number;
  isAvailable: boolean;
  startTime: string;
  endTime: string;
}

export interface BlockedTime {
  id: string;
  salonId: string;
  staffId?: string | null;
  startTime: Date;
  endTime: Date;
  reason?: string | null;
}

export interface Appointment {
  id: string;
  salonId: string;
  userId?: string | null;
  staffId?: string | null;
  status: AppointmentStatus;
  startTime: Date;
  endTime: Date;
  totalPrice: number;
  totalDuration: number;
  notes?: string | null;
  guestName?: string | null;
  guestEmail?: string | null;
  guestPhone?: string | null;
  createdAt: Date;
  updatedAt: Date;
  salon?: Salon;
  staff?: Staff | null;
  user?: User | null;
  services?: AppointmentService[];
}

export interface AppointmentService {
  id: string;
  appointmentId: string;
  serviceId: string;
  price: number;
  duration: number;
  service?: Service;
}

export interface Review {
  id: string;
  salonId: string;
  userId: string;
  appointmentId: string;
  rating: number;
  comment?: string | null;
  ownerReply?: string | null;
  isPublished: boolean;
  createdAt: Date;
  user?: User;
}

export interface Favorite {
  userId: string;
  salonId: string;
  createdAt: Date;
  salon?: Salon;
}

// Booking flow types
export interface BookingSelection {
  salonId: string;
  services: Service[];
  staffId: string | null; // null = first available
  date: Date | null;
  timeSlot: string | null; // "HH:mm"
  totalDuration: number;
  totalPrice: number;
}

export interface TimeSlot {
  time: string; // "HH:mm"
  available: boolean;
  staffId?: string;
}

// Search/filter types
export interface SalonSearchParams {
  city?: string;
  district?: string;
  service?: string;
  date?: string;
  rating?: number;
  minPrice?: number;
  maxPrice?: number;
  verifiedOnly?: boolean;
  availableToday?: boolean;
  openNow?: boolean;
  sort?: "recommended" | "rating" | "price_asc" | "nearest_slot" | "newest";
  page?: number;
  limit?: number;
}

// Dashboard stats
export interface SalonStats {
  todayAppointments: number;
  pendingAppointments: number;
  confirmedAppointments: number;
  completedThisMonth: number;
  revenueThisMonth: number;
  avgRating: number;
  reviewCount: number;
}

export interface AdminStats {
  totalSalons: number;
  activeSalons: number;
  pendingSalons: number;
  totalUsers: number;
  totalAppointments: number;
  todayAppointments: number;
  monthlyRevenue: number;
}
