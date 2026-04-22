import Link from "next/link";
import { MapPin, Star, Heart } from "lucide-react";
import { MOCK_SALONS, getMinPrice } from "@/data/mock";
import { formatCurrency } from "@/lib/utils";

const FAV_IDS = ["salon-1", "salon-2", "salon-8"];

export default function FavorilerPage() {
  const favSalons = MOCK_SALONS.filter(s => FAV_IDS.includes(s.id));

  return (
    <div className="space-y-6">
      <h1 className="font-display font-bold text-2xl text-accent">Favorilerim</h1>

      {favSalons.length === 0 ? (
        <div className="card p-12 text-center">
          <Heart className="w-12 h-12 text-sand-200 mx-auto mb-4" />
          <p className="text-sand-400 mb-4">Henüz favori salonum yok</p>
          <Link href="/salonlar" className="btn-primary btn-sm inline-flex">Salon Keşfet</Link>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 gap-4">
          {favSalons.map((salon) => (
            <div key={salon.id} className="card-hover overflow-hidden">
              <div className="relative aspect-[16/7] overflow-hidden">
                <img src={salon.coverImage || ""} alt={salon.name} className="w-full h-full object-cover" />
                <button className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-soft hover:bg-red-50 transition-colors">
                  <Heart className="w-4 h-4 text-red-500 fill-red-500" />
                </button>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-accent">{salon.name}</h3>
                <div className="flex items-center gap-1 mt-1 text-xs text-sand-400">
                  <MapPin className="w-3.5 h-3.5" /> {salon.district}, {salon.city}
                </div>
                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                    <span className="text-sm font-semibold">{salon.avgRating.toFixed(1)}</span>
                    <span className="text-xs text-sand-400">({salon.reviewCount})</span>
                  </div>
                  <Link href={`/salon/${salon.slug}/randevu`} className="btn-primary btn-sm">Randevu Al</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
