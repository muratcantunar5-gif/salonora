"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, MapPin, Scissors, Calendar, Sparkles } from "lucide-react";
import { CITIES, ALL_SERVICES_LIST } from "@/data/mock";
import { APP_CONFIG } from "@/config/app";

export default function HeroSection() {
  const router = useRouter();
  const [city, setCity] = useState("");
  const [district, setDistrict] = useState("");
  const [service, setService] = useState("");

  const selectedCityData = CITIES.find((c) => c.name === city);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (city) params.set("sehir", city);
    if (district) params.set("ilce", district);
    if (service) params.set("hizmet", service);
    router.push(`/salonlar?${params.toString()}`);
  };

  return (
    <section className="relative overflow-hidden bg-accent min-h-[85vh] flex items-center">
      {/* Background texture */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url("https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1600&q=60")`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-accent/80 via-accent/70 to-accent/90" />
        {/* Gold accent line */}
        <div className="absolute top-0 left-0 right-0 h-1 gradient-gold" />
      </div>

      {/* Floating decorative elements */}
      <div className="absolute top-1/4 right-10 w-32 h-32 rounded-full bg-primary-500/10 blur-3xl" />
      <div className="absolute bottom-1/4 left-10 w-48 h-48 rounded-full bg-primary-300/10 blur-3xl" />

      <div className="container-app relative z-10 py-20">
        <div className="max-w-3xl mx-auto text-center">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 badge-gold mb-6 bg-primary-500/20 text-primary-200 border border-primary-500/30 px-4 py-2 rounded-full">
            <Sparkles className="w-4 h-4" />
            <span className="text-sm font-medium">Türkiye&apos;nin Güzellik Randevu Platformu</span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-white leading-tight mb-6">
            En İyi Salona{" "}
            <span className="text-gradient-gold">Anında</span>{" "}
            Randevu Al
          </h1>

          <p className="text-lg md:text-xl text-sand-300 mb-10 leading-relaxed">
            Binlerce uzman stilist, berber ve güzellik salonu arasından seçin.
            Kolayca randevu alın, beklemeyin.
          </p>

          {/* Search form */}
          <div className="bg-white rounded-2xl shadow-strong p-2 md:p-3">
            <form onSubmit={handleSearch}>
              <div className="flex flex-col md:flex-row gap-2">
                {/* City */}
                <div className="flex-1 flex items-center gap-3 bg-sand-50 rounded-xl px-4 py-3">
                  <MapPin className="w-5 h-5 text-primary-500 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <label className="text-xs text-sand-500 font-medium block">Şehir</label>
                    <select
                      value={city}
                      onChange={(e) => { setCity(e.target.value); setDistrict(""); }}
                      className="bg-transparent text-accent text-sm font-medium w-full focus:outline-none appearance-none cursor-pointer"
                    >
                      <option value="">Tüm Şehirler</option>
                      {CITIES.map((c) => (
                        <option key={c.name} value={c.name}>{c.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* District */}
                <div className="flex-1 flex items-center gap-3 bg-sand-50 rounded-xl px-4 py-3">
                  <MapPin className="w-5 h-5 text-sand-400 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <label className="text-xs text-sand-500 font-medium block">İlçe</label>
                    <select
                      value={district}
                      onChange={(e) => setDistrict(e.target.value)}
                      className="bg-transparent text-accent text-sm font-medium w-full focus:outline-none appearance-none cursor-pointer disabled:opacity-40"
                      disabled={!city}
                    >
                      <option value="">Tüm İlçeler</option>
                      {selectedCityData?.districts.map((d) => (
                        <option key={d} value={d}>{d}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Service */}
                <div className="flex-1 flex items-center gap-3 bg-sand-50 rounded-xl px-4 py-3">
                  <Scissors className="w-5 h-5 text-sand-400 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <label className="text-xs text-sand-500 font-medium block">Hizmet</label>
                    <select
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="bg-transparent text-accent text-sm font-medium w-full focus:outline-none appearance-none cursor-pointer"
                    >
                      <option value="">Tüm Hizmetler</option>
                      {ALL_SERVICES_LIST.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <button type="submit" className="btn-primary rounded-xl px-6 py-3 text-sm font-semibold whitespace-nowrap">
                  <Search className="w-4 h-4" />
                  Salon Bul
                </button>
              </div>
            </form>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap items-center justify-center gap-8 mt-10">
            {[
              { value: "500+", label: "Anlaşmalı Salon" },
              { value: "50K+", label: "Mutlu Müşteri" },
              { value: "6", label: "Büyük Şehir" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl font-display font-bold text-primary-400">{stat.value}</div>
                <div className="text-sm text-sand-400 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 60L1440 60L1440 0C1200 40 900 60 720 60C540 60 240 40 0 0L0 60Z" fill="#FAFAF8" />
        </svg>
      </div>
    </section>
  );
}
