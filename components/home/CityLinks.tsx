import Link from "next/link";
import { MapPin } from "lucide-react";
import { CITIES } from "@/data/mock";
import { MOCK_SALONS } from "@/data/mock";

export default function CityLinks() {
  return (
    <section className="section-padding bg-white">
      <div className="container-app">
        <div className="text-center mb-12">
          <p className="text-primary-600 font-medium text-sm uppercase tracking-wider mb-2">Şehirler</p>
          <h2 className="section-title">Şehrinizdeki Salonlar</h2>
          <p className="section-subtitle mx-auto">Türkiye&apos;nin her köşesinde güvenilir salonlar</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {CITIES.map((city) => {
            const count = MOCK_SALONS.filter((s) => s.city === city.name && s.status === "ACTIVE").length;
            const bgImages: Record<string, string> = {
              "İstanbul": "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=400&q=60",
              "Ankara": "https://images.unsplash.com/photo-1555400165-e54b6aff6d45?w=400&q=60",
              "İzmir": "https://images.unsplash.com/photo-1572731714408-8e0ff67a5c0b?w=400&q=60",
              "Bursa": "https://images.unsplash.com/photo-1589561253831-b1e30d0f0e41?w=400&q=60",
              "Antalya": "https://images.unsplash.com/photo-1533104816931-20fa691ff6ca?w=400&q=60",
              "Tekirdağ": "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=60",
            };

            return (
              <Link
                key={city.name}
                href={`/salonlar?sehir=${encodeURIComponent(city.name)}`}
                className="group relative overflow-hidden rounded-2xl aspect-square shadow-soft hover:shadow-medium transition-all duration-300 hover:-translate-y-1"
              >
                <img
                  src={bgImages[city.name] || "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=400&q=60"}
                  alt={city.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-accent/80 via-accent/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-primary-300" />
                    <span className="font-display font-semibold text-white text-base">{city.name}</span>
                  </div>
                  <span className="text-xs text-sand-300 mt-0.5 block">{count} salon</span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
