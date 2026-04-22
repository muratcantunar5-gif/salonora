"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Search, SlidersHorizontal, MapPin, Star, Shield, X, Sparkles, ChevronDown } from "lucide-react";
import { getSalonsByFilter, MOCK_SERVICES, getMinPrice, CITIES, ALL_SERVICES_LIST } from "@/data/mock";
import { formatCurrency, truncate } from "@/lib/utils";
import type { Salon } from "@/types";

interface Props {
  searchParams: {
    sehir?: string;
    ilce?: string;
    hizmet?: string;
    siralama?: string;
    dogrulanmis?: string;
  };
}

export default function SalonListingClient({ searchParams }: Props) {
  const router = useRouter();
  const [showFilters, setShowFilters] = useState(false);
  const [city, setCity] = useState(searchParams.sehir || "");
  const [district, setDistrict] = useState(searchParams.ilce || "");
  const [service, setService] = useState(searchParams.hizmet || "");
  const [sort, setSort] = useState(searchParams.siralama || "recommended");
  const [verifiedOnly, setVerifiedOnly] = useState(searchParams.dogrulanmis === "1");

  const selectedCityData = CITIES.find((c) => c.name === city);

  const salons = getSalonsByFilter({
    city: city || undefined,
    district: district || undefined,
    service: service || undefined,
    verifiedOnly,
    sort,
  });

  const updateSearch = (updates: Record<string, string>) => {
    const params = new URLSearchParams();
    const merged = { sehir: city, ilce: district, hizmet: service, siralama: sort, dogrulanmis: verifiedOnly ? "1" : "", ...updates };
    Object.entries(merged).forEach(([k, v]) => { if (v) params.set(k, v); });
    router.push(`/salonlar?${params.toString()}`, { scroll: false });
  };

  const clearFilter = (key: string) => {
    if (key === "city") { setCity(""); setDistrict(""); updateSearch({ sehir: "", ilce: "" }); }
    else if (key === "district") { setDistrict(""); updateSearch({ ilce: "" }); }
    else if (key === "service") { setService(""); updateSearch({ hizmet: "" }); }
    else if (key === "verified") { setVerifiedOnly(false); updateSearch({ dogrulanmis: "" }); }
  };

  const activeFilters = [
    city && { key: "city", label: city },
    district && { key: "district", label: district },
    service && { key: "service", label: service },
    verifiedOnly && { key: "verified", label: "Sadece Doğrulanmış" },
  ].filter(Boolean) as { key: string; label: string }[];

  return (
    <div className="min-h-screen bg-sand-50">
      {/* Header bar */}
      <div className="bg-white border-b border-sand-200 sticky top-16 z-30">
        <div className="container-app py-3">
          <div className="flex items-center gap-3">
            {/* Search bar */}
            <div className="flex-1 flex items-center gap-2 bg-sand-50 rounded-xl border border-sand-200 px-4 py-2.5">
              <Search className="w-4 h-4 text-sand-400 flex-shrink-0" />
              <input
                type="text"
                placeholder="Salon adı veya hizmet ara..."
                className="flex-1 bg-transparent text-sm text-accent placeholder:text-sand-400 focus:outline-none"
                value={service}
                onChange={(e) => setService(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && updateSearch({ hizmet: service })}
              />
              {service && (
                <button onClick={() => clearFilter("service")} className="text-sand-400 hover:text-accent">
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* City select */}
            <select
              value={city}
              onChange={(e) => { setCity(e.target.value); setDistrict(""); updateSearch({ sehir: e.target.value, ilce: "" }); }}
              className="hidden md:block input py-2.5 w-36 text-sm"
            >
              <option value="">Tüm Şehirler</option>
              {CITIES.map((c) => <option key={c.name} value={c.name}>{c.name}</option>)}
            </select>

            {/* Sort */}
            <select
              value={sort}
              onChange={(e) => { setSort(e.target.value); updateSearch({ siralama: e.target.value }); }}
              className="hidden md:block input py-2.5 w-44 text-sm"
            >
              <option value="recommended">Önerilen</option>
              <option value="rating">En Yüksek Puan</option>
              <option value="price_asc">En Düşük Fiyat</option>
              <option value="newest">En Yeni</option>
            </select>

            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`btn-secondary btn-sm flex items-center gap-2 ${showFilters ? "bg-primary-50 border-primary-300 text-primary-700" : ""}`}
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span className="hidden sm:inline">Filtrele</span>
              {activeFilters.length > 0 && (
                <span className="w-5 h-5 gradient-gold text-white text-xs rounded-full flex items-center justify-center">
                  {activeFilters.length}
                </span>
              )}
            </button>
          </div>

          {/* Active filter chips */}
          {activeFilters.length > 0 && (
            <div className="flex items-center gap-2 mt-2 flex-wrap">
              {activeFilters.map((f) => (
                <span key={f.key} className="inline-flex items-center gap-1.5 bg-primary-100 text-primary-700 text-xs font-medium px-3 py-1 rounded-full">
                  {f.label}
                  <button onClick={() => clearFilter(f.key)} className="hover:text-primary-900">
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
              <button
                onClick={() => { setCity(""); setDistrict(""); setService(""); setVerifiedOnly(false); router.push("/salonlar"); }}
                className="text-xs text-sand-500 hover:text-accent underline"
              >
                Tümünü temizle
              </button>
            </div>
          )}

          {/* Extended filters panel */}
          {showFilters && (
            <div className="mt-3 pt-3 border-t border-sand-100 flex flex-wrap gap-4">
              <div>
                <label className="text-xs text-sand-500 font-medium block mb-1.5">Şehir</label>
                <select
                  value={city}
                  onChange={(e) => { setCity(e.target.value); setDistrict(""); updateSearch({ sehir: e.target.value, ilce: "" }); }}
                  className="input py-2 text-sm w-36"
                >
                  <option value="">Tüm Şehirler</option>
                  {CITIES.map((c) => <option key={c.name} value={c.name}>{c.name}</option>)}
                </select>
              </div>
              {city && selectedCityData && (
                <div>
                  <label className="text-xs text-sand-500 font-medium block mb-1.5">İlçe</label>
                  <select
                    value={district}
                    onChange={(e) => { setDistrict(e.target.value); updateSearch({ ilce: e.target.value }); }}
                    className="input py-2 text-sm w-36"
                  >
                    <option value="">Tüm İlçeler</option>
                    {selectedCityData.districts.map((d) => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>
              )}
              <div>
                <label className="text-xs text-sand-500 font-medium block mb-1.5">Hizmet</label>
                <select
                  value={service}
                  onChange={(e) => { setService(e.target.value); updateSearch({ hizmet: e.target.value }); }}
                  className="input py-2 text-sm w-44"
                >
                  <option value="">Tüm Hizmetler</option>
                  {ALL_SERVICES_LIST.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div className="flex items-end pb-0.5">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={verifiedOnly}
                    onChange={(e) => { setVerifiedOnly(e.target.checked); updateSearch({ dogrulanmis: e.target.checked ? "1" : "" }); }}
                    className="w-4 h-4 rounded border-sand-300 text-primary-500"
                  />
                  <span className="text-sm font-medium text-accent">Sadece Doğrulanmış</span>
                </label>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Results */}
      <div className="container-app py-8">
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-sand-600">
            <span className="font-semibold text-accent">{salons.length}</span> salon bulundu
            {city && <span> — {city}{district && `, ${district}`}</span>}
          </p>
        </div>

        {salons.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-20 h-20 bg-sand-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-9 h-9 text-sand-400" />
            </div>
            <h3 className="font-display font-semibold text-xl text-accent mb-2">Sonuç bulunamadı</h3>
            <p className="text-sand-500 mb-6">Arama kriterlerinizi değiştirerek tekrar deneyin</p>
            <button onClick={() => { setCity(""); setDistrict(""); setService(""); setVerifiedOnly(false); router.push("/salonlar"); }} className="btn-primary">
              Filtreleri Temizle
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {salons.map((salon) => (
              <SalonCard key={salon.id} salon={salon} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function SalonCard({ salon }: { salon: Salon }) {
  const minPrice = getMinPrice(salon.id);
  const services = MOCK_SERVICES.filter((s) => s.salonId === salon.id).slice(0, 3);

  return (
    <Link href={`/salon/${salon.slug}`} className="card-hover group overflow-hidden block">
      {/* Cover */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={salon.coverImage || "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&q=70"}
          alt={salon.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
        <div className="absolute top-2 left-2 flex gap-1.5 flex-wrap">
          {salon.isVerified && (
            <span className="inline-flex items-center gap-1 bg-blue-600 text-white text-xs font-medium px-2 py-0.5 rounded-full">
              <Shield className="w-3 h-3" /> Doğrulanmış
            </span>
          )}
          {salon.isFeatured && (
            <span className="inline-flex items-center gap-1 bg-primary-500 text-white text-xs font-medium px-2 py-0.5 rounded-full">
              <Sparkles className="w-3 h-3" /> Öne Çıkan
            </span>
          )}
        </div>
        <div className="absolute bottom-2 right-2 flex items-center gap-1 bg-white/95 rounded-full px-2 py-0.5">
          <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
          <span className="text-xs font-semibold">{salon.avgRating.toFixed(1)}</span>
          <span className="text-xs text-sand-400">({salon.reviewCount})</span>
        </div>
      </div>

      <div className="p-4">
        <h3 className="font-display font-semibold text-base text-accent group-hover:text-primary-600 transition-colors line-clamp-1">
          {salon.name}
        </h3>
        <div className="flex items-center gap-1 mt-1">
          <MapPin className="w-3.5 h-3.5 text-sand-400 flex-shrink-0" />
          <span className="text-xs text-sand-500">{salon.district}, {salon.city}</span>
        </div>
        {salon.about && (
          <p className="text-xs text-sand-500 mt-2 leading-relaxed line-clamp-2">{salon.about}</p>
        )}
        {services.length > 0 && (
          <div className="flex gap-1.5 mt-3 flex-wrap">
            {services.map((s) => (
              <span key={s.id} className="text-xs bg-sand-100 text-sand-600 px-2 py-0.5 rounded-full">{s.name}</span>
            ))}
          </div>
        )}
        <div className="flex items-center justify-between mt-3 pt-3 border-t border-sand-100">
          <span className="text-xs text-sand-500">
            <span className="font-semibold text-accent text-sm">{formatCurrency(minPrice)}</span>&#39;den
          </span>
          <span className="text-xs font-medium text-primary-600 group-hover:underline">Randevu →</span>
        </div>
      </div>
    </Link>
  );
}
