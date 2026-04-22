import type { Metadata } from "next";
import { MOCK_SALONS } from "@/data/mock";
import SalonForm from "@/components/admin/SalonForm";
import { notFound } from "next/navigation";

interface Props {
  params: Promise<{ salonId: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { salonId } = await params;
  const salon = MOCK_SALONS.find(s => s.id === salonId);
  return { title: salon ? `Düzenle: ${salon.name} — Admin` : "Salon Düzenle" };
}

export default async function SalonDuzenlePage({ params }: Props) {
  const { salonId } = await params;
  const salon = MOCK_SALONS.find(s => s.id === salonId);
  if (!salon) notFound();

  return (
    <SalonForm
      mode="edit"
      initial={{
        id: salon.id,
        name: salon.name,
        slug: salon.slug,
        city: salon.city,
        district: salon.district,
        address: salon.address,
        phone: salon.phone,
        email: salon.email || "",
        website: salon.website || "",
        about: salon.about || "",
        status: salon.status,
        isVerified: salon.isVerified,
        isFeatured: salon.isFeatured,
        coverImage: salon.coverImage,
        galleryImages: salon.galleryImages,
        seoTitle: salon.seoTitle || "",
        seoDescription: salon.seoDescription || "",
        ownerEmail: "",
      }}
    />
  );
}
