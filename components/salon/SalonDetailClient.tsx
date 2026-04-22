"use client";

import { useState } from "react";
import Link from "next/link";
import {
  MapPin, Phone, Star, Shield, Sparkles, Clock, ChevronRight,
  Heart, Share2, ExternalLink, CheckCircle, MessageCircle, ChevronDown, ChevronUp
} from "lucide-react";
import { formatCurrency, formatDuration, getDayName, truncate } from "@/lib/utils";
import type { Salon, ServiceCategory, Staff, Review } from "@/types";

interface SalonWithDetails extends Salon {
  serviceCategories: (ServiceCategory & { services: import("@/types").Service[] })[];
  salonHours: import("@/types").SalonHour[];
  reviews: Review[];
}

export default function SalonDetailClient({ salon }: { salon: SalonWithDetails }) {
  const [activeTab, setActiveTab] = useState<"hizmetler" | "ekip" | "yorumlar">("hizmetler");
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [expandedAbout, setExpandedAbout] = useState(false);

  const ratingBreakdown = [5, 4, 3, 2, 1].map((r) => ({
    rating: r,
    count: salon.reviews.filter((rev) => rev.rating === r).length,
    pct: salon.reviews.length
      ? Math.round((salon.reviews.filter((rev) => rev.rating === r).length / salon.reviews.length) * 100)
      : 0,
  }));

  return (
    <div className="min-h-screen bg-sand-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-sand-100">
        <div className="container-app py-3">
          <nav className="flex items-center gap-2 text-xs text-sand-500">
            <Link href="/" className="hover:text-accent">Ana Sayfa</Link>
            <ChevronRight className="w-3 h-3" />
            <Link href="/salonlar" className="hover:text-accent">Salonlar</Link>
            <ChevronRight className="w-3 h-3" />
            <Link href={`/salonlar?sehir=${encodeURIComponent(salon.city)}`} className="hover:text-accent">{salon.city}</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-accent font-medium">{salon.name}</span>
          </nav>
        </div>
      </div>

      {/* Gallery */}
      <div className="bg-accent">
        <div className="container-app py-4">
          <div className="grid grid-cols-4 gap-2 h-64 md:h-80 rounded-2xl overflow-hidden">
            <div className="col-span-2 row-span-2 relative cursor-pointer" onClick={() => setGalleryOpen(true)}>
              <img
                src={salon.coverImage || "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&q=80"}
                alt={salon.name}
                className="w-full h-full object-cover hover:brightness-95 transition"
              />
            </div>
            {salon.galleryImages.slice(0, 3).map((img, i) => (
              <div key={i} className="relative cursor-pointer" onClick={() => setGalleryOpen(true)}>
                <img src={img} alt={`${salon.name} ${i + 2}`} className="w-full h-full object-cover hover:brightness-95 transition" />
                {i === 2 && salon.galleryImages.length > 4 && (
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                    <span className="text-white font-semibold text-sm">+{salon.galleryImages.length - 3} fotoğraf</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="container-app py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Salon header */}
            <div className="card p-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    {salon.isVerified && (
                      <span className="badge-verified text-xs"><Shield className="w-3 h-3" /> Doğrulanmış</span>
                    )}
                    {salon.isFeatured && (
                      <span className="badge-gold text-xs"><Sparkles className="w-3 h-3" /> Öne Çıkan</span>
                    )}
                  </div>
                  <h1 className="font-display font-bold text-2xl md:text-3xl text-accent">{salon.name}</h1>
                  <div className="flex items-center gap-1.5 mt-2">
                    <MapPin className="w-4 h-4 text-sand-400" />
                    <span className="text-sand-600 text-sm">{salon.address}</span>
                  </div>
                  <div className="flex items-center gap-4 mt-3">
                    <div className="flex items-center gap-1.5">
                      <div className="flex items-center gap-0.5">
                        {[1,2,3,4,5].map((s) => (
                          <Star key={s} className={`w-4 h-4 ${s <= Math.round(salon.avgRating) ? "text-amber-400 fill-amber-400" : "text-sand-200"}`} />
                        ))}
                      </div>
                      <span className="font-semibold text-accent">{salon.avgRating.toFixed(1)}</span>
                      <span className="text-sand-400 text-sm">({salon.reviewCount} yorum)</span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="btn-ghost p-2 rounded-xl" aria-label="Favorilere ekle">
                    <Heart className="w-5 h-5" />
                  </button>
                  <button className="btn-ghost p-2 rounded-xl" aria-label="Paylaş">
                    <Share2 className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Quick contacts */}
              <div className="flex flex-wrap gap-3 mt-4 pt-4 border-t border-sand-100">
                <a href={`tel:${salon.phone}`} className="btn-secondary btn-sm gap-2">
                  <Phone className="w-4 h-4" /> {salon.phone}
                </a>
                {salon.website && (
                  <a href={salon.website} target="_blank" rel="noopener noreferrer" className="btn-secondary btn-sm gap-2">
                    <ExternalLink className="w-4 h-4" /> Web Sitesi
                  </a>
                )}
              </div>
            </div>

            {/* About */}
            {salon.about && (
              <div className="card p-6">
                <h2 className="font-display font-semibold text-lg text-accent mb-3">Salon Hakkında</h2>
                <p className="text-sand-600 text-sm leading-relaxed">
                  {expandedAbout ? salon.about : truncate(salon.about, 250)}
                </p>
                {salon.about.length > 250 && (
                  <button
                    onClick={() => setExpandedAbout(!expandedAbout)}
                    className="flex items-center gap-1 text-primary-600 text-sm font-medium mt-2 hover:text-primary-700"
                  >
                    {expandedAbout ? (<><ChevronUp className="w-4 h-4" /> Daha az göster</>) : (<><ChevronDown className="w-4 h-4" /> Devamını oku</>)}
                  </button>
                )}
              </div>
            )}

            {/* Tabs */}
            <div className="card overflow-hidden">
              <div className="flex border-b border-sand-100">
                {(["hizmetler", "ekip", "yorumlar"] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`flex-1 py-3.5 text-sm font-medium capitalize transition-colors ${
                      activeTab === tab
                        ? "text-primary-600 border-b-2 border-primary-500 bg-primary-50/50"
                        : "text-sand-500 hover:text-accent"
                    }`}
                  >
                    {tab === "hizmetler" ? "Hizmetler" : tab === "ekip" ? "Ekip" : `Yorumlar (${salon.reviewCount})`}
                  </button>
                ))}
              </div>

              <div className="p-6">
                {activeTab === "hizmetler" && (
                  <ServicesTab categories={salon.serviceCategories} />
                )}
                {activeTab === "ekip" && (
                  <StaffTab staff={salon.staff as Staff[]} />
                )}
                {activeTab === "yorumlar" && (
                  <ReviewsTab reviews={salon.reviews} avgRating={salon.avgRating} breakdown={ratingBreakdown} />
                )}
              </div>
            </div>

            {/* Working hours */}
            <div className="card p-6">
              <h2 className="font-display font-semibold text-lg text-accent mb-4">Çalışma Saatleri</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {salon.salonHours.map((h) => {
                  const today = new Date().getDay();
                  const isToday = h.dayOfWeek === today;
                  return (
                    <div
                      key={h.dayOfWeek}
                      className={`flex items-center justify-between py-2 px-3 rounded-xl text-sm ${
                        isToday ? "bg-primary-50 border border-primary-200" : "bg-sand-50"
                      }`}
                    >
                      <span className={`font-medium ${isToday ? "text-primary-700" : "text-accent"}`}>
                        {getDayName(h.dayOfWeek)} {isToday && <span className="text-xs ml-1">(Bugün)</span>}
                      </span>
                      {h.isOpen ? (
                        <span className={isToday ? "text-primary-600 font-semibold" : "text-sand-600"}>
                          {h.openTime} – {h.closeTime}
                        </span>
                      ) : (
                        <span className="text-red-500 font-medium">Kapalı</span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Sticky booking card */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 space-y-4">
              <BookingCard salon={salon} />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile sticky CTA */}
      <div className="fixed bottom-0 left-0 right-0 lg:hidden z-40 p-4 bg-white border-t border-sand-200 shadow-strong">
        <Link href={`/salon/${salon.slug}/randevu`} className="btn-primary w-full justify-center py-4 text-base font-semibold">
          Randevu Al
        </Link>
      </div>
    </div>
  );
}

function ServicesTab({ categories }: { categories: (ServiceCategory & { services: import("@/types").Service[] })[] }) {
  return (
    <div className="space-y-6">
      {categories.map((cat) => (
        <div key={cat.id}>
          <h3 className="font-semibold text-accent text-sm uppercase tracking-wider mb-3 pb-2 border-b border-sand-100">
            {cat.name}
          </h3>
          <div className="space-y-3">
            {cat.services.filter(s => s.isActive).map((service) => (
              <div key={service.id} className="flex items-start justify-between gap-4 py-2">
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-accent text-sm">{service.name}</p>
                  {service.description && (
                    <p className="text-xs text-sand-500 mt-0.5">{service.description}</p>
                  )}
                  <div className="flex items-center gap-1 mt-1">
                    <Clock className="w-3.5 h-3.5 text-sand-400" />
                    <span className="text-xs text-sand-500">{formatDuration(service.duration)}</span>
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <span className="font-semibold text-accent">{formatCurrency(service.price)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function StaffTab({ staff }: { staff: Staff[] }) {
  if (!staff.length) return <p className="text-sand-500 text-sm">Personel bilgisi bulunmuyor.</p>;
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {staff.filter(s => s.isActive).map((member) => (
        <div key={member.id} className="flex gap-4 p-4 bg-sand-50 rounded-xl">
          {member.photo ? (
            <img src={member.photo} alt={member.name} className="w-14 h-14 rounded-xl object-cover flex-shrink-0" />
          ) : (
            <div className="w-14 h-14 gradient-gold rounded-xl flex items-center justify-center flex-shrink-0">
              <span className="text-white font-bold text-lg">{member.name[0]}</span>
            </div>
          )}
          <div className="min-w-0">
            <p className="font-semibold text-accent text-sm">{member.name}</p>
            {member.title && <p className="text-xs text-primary-600 mt-0.5">{member.title}</p>}
            {member.bio && <p className="text-xs text-sand-500 mt-1 line-clamp-2">{member.bio}</p>}
          </div>
        </div>
      ))}
    </div>
  );
}

function ReviewsTab({ reviews, avgRating, breakdown }: { reviews: Review[]; avgRating: number; breakdown: { rating: number; count: number; pct: number }[] }) {
  return (
    <div>
      {/* Summary */}
      <div className="flex gap-8 mb-6 p-5 bg-sand-50 rounded-2xl">
        <div className="text-center">
          <div className="text-4xl font-display font-bold text-accent">{avgRating.toFixed(1)}</div>
          <div className="flex items-center gap-0.5 justify-center mt-1">
            {[1,2,3,4,5].map((s) => (
              <Star key={s} className={`w-4 h-4 ${s <= Math.round(avgRating) ? "text-amber-400 fill-amber-400" : "text-sand-200"}`} />
            ))}
          </div>
          <div className="text-xs text-sand-500 mt-1">{reviews.length} yorum</div>
        </div>
        <div className="flex-1 space-y-1.5">
          {breakdown.map((b) => (
            <div key={b.rating} className="flex items-center gap-2 text-xs">
              <span className="w-3 text-sand-500">{b.rating}</span>
              <div className="flex-1 h-2 bg-sand-200 rounded-full overflow-hidden">
                <div className="h-full bg-amber-400 rounded-full transition-all" style={{ width: `${b.pct}%` }} />
              </div>
              <span className="w-6 text-sand-400">{b.count}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Reviews list */}
      {reviews.length === 0 ? (
        <p className="text-sand-500 text-sm text-center py-4">Henüz yorum bulunmuyor.</p>
      ) : (
        <div className="space-y-4">
          {reviews.map((review) => (
            <div key={review.id} className="py-4 border-b border-sand-100 last:border-0">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 gradient-gold rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-xs font-bold">{review.user?.name?.[0] || "M"}</span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-medium text-accent text-sm">{review.user?.name || "Müşteri"}</span>
                    <span className="text-xs text-sand-400">
                      {new Date(review.createdAt).toLocaleDateString("tr-TR", { month: "long", year: "numeric" })}
                    </span>
                  </div>
                  <div className="flex items-center gap-0.5 mt-1">
                    {[1,2,3,4,5].map((s) => (
                      <Star key={s} className={`w-3.5 h-3.5 ${s <= review.rating ? "text-amber-400 fill-amber-400" : "text-sand-200"}`} />
                    ))}
                  </div>
                  {review.comment && <p className="text-sm text-sand-600 mt-2 leading-relaxed">{review.comment}</p>}
                  {review.ownerReply && (
                    <div className="mt-3 bg-primary-50 border border-primary-100 rounded-xl p-3">
                      <div className="flex items-center gap-1.5 mb-1">
                        <MessageCircle className="w-3.5 h-3.5 text-primary-600" />
                        <span className="text-xs font-semibold text-primary-700">Salon yanıtı</span>
                      </div>
                      <p className="text-xs text-sand-600 leading-relaxed">{review.ownerReply}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function BookingCard({ salon }: { salon: Salon }) {
  return (
    <div className="card p-6">
      <h2 className="font-display font-semibold text-lg text-accent mb-1">Randevu Al</h2>
      <p className="text-xs text-sand-500 mb-5">Hızlı ve kolay online randevu</p>

      <div className="space-y-3 mb-5">
        {[
          { icon: CheckCircle, text: "Anında onay" },
          { icon: CheckCircle, text: "Ücretsiz iptal imkânı" },
          { icon: CheckCircle, text: "Misafir randevu desteklenir" },
        ].map(({ icon: Icon, text }) => (
          <div key={text} className="flex items-center gap-2 text-sm text-sand-600">
            <Icon className="w-4 h-4 text-emerald-500 flex-shrink-0" />
            {text}
          </div>
        ))}
      </div>

      <Link href={`/salon/${salon.slug}/randevu`} className="btn-primary w-full justify-center py-4 text-base font-semibold">
        Randevu Oluştur
      </Link>

      <div className="mt-4 pt-4 border-t border-sand-100 text-center">
        <p className="text-xs text-sand-400">veya</p>
        <a href={`tel:${salon.phone}`} className="flex items-center justify-center gap-2 text-sm font-medium text-accent mt-2 hover:text-primary-600 transition-colors">
          <Phone className="w-4 h-4" /> Telefonla Ara
        </a>
      </div>

      <div className="mt-4 pt-4 border-t border-sand-100 text-center">
        <Link href={`/salon/${salon.slug}/giris`} className="text-xs text-sand-400 hover:text-sand-600 transition-colors">
          Salon sahibi misiniz? <span className="text-primary-600 font-medium">Panel Girişi →</span>
        </Link>
      </div>
    </div>
  );
}
