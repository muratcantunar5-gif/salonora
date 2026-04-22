import { notFound } from "next/navigation";
import { getSalonWithDetails } from "@/data/mock";
import BookingFlow from "@/components/booking/BookingFlow";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const salon = getSalonWithDetails(slug);
  return { title: salon ? `Randevu Al — ${salon.name}` : "Randevu Al" };
}

export default async function RandevuPage({ params }: Props) {
  const { slug } = await params;
  const salon = getSalonWithDetails(slug);
  if (!salon) notFound();
  return <BookingFlow salon={salon} />;
}
