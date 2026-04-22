import Link from "next/link";
import { ArrowRight, Star, MapPin, Shield, Sparkles } from "lucide-react";
import { MOCK_SALONS, MOCK_SERVICES, getMinPrice } from "@/data/mock";
import { formatCurrency, truncate } from "@/lib/utils";

export default function FeaturedSalons() {
  const featured = MOCK_SALONS.filter((s) => s.isFeatured && s.status === "ACTIVE").slice(0, 4);

  return (
    <section className="section-padding bg-sand-50">
      <div className="container-app">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-primary-600 font-medium text-sm uppercase tracking-wider mb-2">Öne Çıkan Salonlar</p>
            <h2 className="section-title">En Beğenilen Salonlar</h2>
            <p className="section-subtitle">Müşterilerimizin en çok tercih ettiği, doğrulanmış premium salonlar</p>
          </div>
          <Link href="/salonlar" className="hidden md:flex items-center gap-2 text-primary-600 font-medium hover:text-primary-700 transition-colors">
            Tümünü Gör <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((salon, i) => {
            const minPrice = getMinPrice(salon.id);
            return (
              <Link
                key={salon.id}
                href={`/salon/${salon.slug}`}
                className="card-hover group overflow-hidden"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                {/* Cover */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={salon.coverImage || "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&q=70"}
                    alt={salon.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                  {/* Badges */}
                  <div className="absolute top-3 left-3 flex gap-2">
                    {salon.isVerified && (
                      <span className="inline-flex items-center gap-1 bg-blue-600 text-white text-xs font-medium px-2 py-1 rounded-full">
                        <Shield className="w-3 h-3" /> Doğrulanmış
                      </span>
                    )}
                    {salon.isFeatured && (
                      <span className="inline-flex items-center gap-1 bg-primary-500 text-white text-xs font-medium px-2 py-1 rounded-full">
                        <Sparkles className="w-3 h-3" /> Öne Çıkan
                      </span>
                    )}
                  </div>

                  {/* Rating */}
                  <div className="absolute bottom-3 right-3 flex items-center gap-1 bg-white/95 backdrop-blur-sm rounded-full px-2.5 py-1 shadow-soft">
                    <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                    <span className="text-xs font-semibold text-accent">{salon.avgRating.toFixed(1)}</span>
                    <span className="text-xs text-sand-400">({salon.reviewCount})</span>
                  </div>
                </div>

                {/* Info */}
                <div className="p-4">
                  <h3 className="font-display font-semibold text-base text-accent group-hover:text-primary-600 transition-colors">
                    {salon.name}
                  </h3>
                  <div className="flex items-center gap-1 mt-1.5">
                    <MapPin className="w-3.5 h-3.5 text-sand-400 flex-shrink-0" />
                    <span className="text-xs text-sand-500">{salon.district}, {salon.city}</span>
                  </div>
                  {salon.about && (
                    <p className="text-xs text-sand-500 mt-2 leading-relaxed">
                      {truncate(salon.about, 80)}
                    </p>
                  )}
                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-sand-100">
                    <span className="text-xs text-sand-500">
                      <span className="font-medium text-accent">{formatCurrency(minPrice)}</span> başlayan fiyatlarla
                    </span>
                    <span className="text-xs text-primary-600 font-medium group-hover:underline">Randevu Al →</span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="flex justify-center mt-8 md:hidden">
          <Link href="/salonlar" className="btn-secondary">
            Tüm Salonları Gör <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
