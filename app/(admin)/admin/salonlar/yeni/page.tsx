import type { Metadata } from "next";
import SalonForm from "@/components/admin/SalonForm";

export const metadata: Metadata = { title: "Yeni Salon Ekle — Admin" };

export default function YeniSalonPage() {
  return <SalonForm mode="create" />;
}
