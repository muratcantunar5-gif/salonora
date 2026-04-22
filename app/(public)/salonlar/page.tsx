import type { Metadata } from "next";
import SalonListingClient from "@/components/salon/SalonListingClient";

export const metadata: Metadata = {
  title: "Salonları Keşfet",
  description: "Türkiye'nin dört bir yanındaki en iyi kuaför ve güzellik salonlarını keşfedin, online randevu alın.",
};

interface Props {
  searchParams: Promise<{
    sehir?: string;
    ilce?: string;
    hizmet?: string;
    siralama?: string;
    dogrulanmis?: string;
  }>;
}

export default async function SalonlarPage({ searchParams }: Props) {
  const resolvedParams = await searchParams;
  return <SalonListingClient searchParams={resolvedParams} />;
}
