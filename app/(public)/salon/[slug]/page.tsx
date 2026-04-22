import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getSalonWithDetails } from "@/data/mock";
import SalonDetailClient from "@/components/salon/SalonDetailClient";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const salon = getSalonWithDetails(slug);
  if (!salon) return { title: "Salon Bulunamadı" };
  return {
    title: salon.seoTitle || `${salon.name} — Online Randevu`,
    description: salon.seoDescription || salon.about || `${salon.name}, ${salon.district}, ${salon.city}`,
    openGraph: {
      title: salon.name,
      description: salon.about || "",
      images: salon.coverImage ? [salon.coverImage] : [],
    },
  };
}

export default async function SalonDetailPage({ params }: Props) {
  const { slug } = await params;
  const salon = getSalonWithDetails(slug);
  if (!salon) notFound();
  return <SalonDetailClient salon={salon} />;
}
