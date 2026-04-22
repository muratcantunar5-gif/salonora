import { Store, Users, Calendar, TrendingUp, CheckCircle, Clock, AlertTriangle, Star } from "lucide-react";
import { MOCK_SALONS } from "@/data/mock";
import { formatCurrency, getSalonStatusLabel } from "@/lib/utils";
import Link from "next/link";

const stats = [
  { label: "Toplam Salon", value: "8", sub: "6 aktif, 2 bekliyor", icon: Store, color: "text-blue-400 bg-blue-400/10" },
  { label: "Kayıtlı Kullanıcı", value: "1.284", sub: "+48 bu ay", icon: Users, color: "text-emerald-400 bg-emerald-400/10" },
  { label: "Toplam Randevu", value: "3.891", sub: "Bu ay 412", icon: Calendar, color: "text-amber-400 bg-amber-400/10" },
  { label: "Platform Geliri", value: "₺186.400", sub: "Tahmini — yakında", icon: TrendingUp, color: "text-primary-400 bg-primary-400/10" },
];

export default function AdminPage() {
  const activeSalons = MOCK_SALONS.filter(s => s.status === "ACTIVE");
  const pendingSalons = MOCK_SALONS.filter(s => s.status === "PENDING_APPROVAL");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display font-bold text-2xl text-white">Platform Genel Bakış</h1>
        <p className="text-slate-400 text-sm mt-1">
          {new Date().toLocaleDateString("tr-TR", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
            <div className={`w-10 h-10 rounded-xl ${s.color} flex items-center justify-center mb-3`}>
              <s.icon className="w-5 h-5" />
            </div>
            <p className="text-2xl font-bold text-white">{s.value}</p>
            <p className="text-xs text-slate-400 mt-0.5">{s.label}</p>
            <p className="text-xs text-slate-500 mt-1">{s.sub}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* All salons */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800">
            <h2 className="font-semibold text-white">Salonlar</h2>
            <Link href="/admin/salonlar" className="text-xs text-primary-400 hover:text-primary-300">Yönet →</Link>
          </div>
          <div className="divide-y divide-slate-800">
            {MOCK_SALONS.slice(0, 6).map((salon) => (
              <div key={salon.id} className="flex items-center gap-3 px-5 py-3.5">
                <div className="w-9 h-9 rounded-xl bg-slate-800 overflow-hidden flex-shrink-0">
                  {salon.coverImage && <img src={salon.coverImage} alt={salon.name} className="w-full h-full object-cover" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-white text-sm truncate">{salon.name}</p>
                  <p className="text-xs text-slate-400">{salon.district}, {salon.city}</p>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  {salon.isVerified && <span title="Doğrulanmış"><CheckCircle className="w-3.5 h-3.5 text-blue-400" /></span>}
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                    salon.status === "ACTIVE" ? "bg-emerald-400/10 text-emerald-400" :
                    salon.status === "PENDING_APPROVAL" ? "bg-amber-400/10 text-amber-400" :
                    "bg-slate-700 text-slate-400"
                  }`}>
                    {getSalonStatusLabel(salon.status)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent activity */}
        <div className="space-y-4">
          {pendingSalons.length > 0 && (
            <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-3">
                <AlertTriangle className="w-4 h-4 text-amber-400" />
                <h3 className="font-semibold text-amber-300">Onay Bekleyen Salonlar</h3>
              </div>
              {pendingSalons.map(s => (
                <div key={s.id} className="flex items-center justify-between py-2">
                  <span className="text-sm text-white">{s.name}</span>
                  <div className="flex gap-2">
                    <button className="text-xs bg-emerald-500 text-white px-3 py-1 rounded-lg hover:bg-emerald-600 transition-colors">Onayla</button>
                    <button className="text-xs bg-red-500/20 text-red-400 px-3 py-1 rounded-lg hover:bg-red-500/30 transition-colors">Reddet</button>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
            <h3 className="font-semibold text-white mb-4">Hızlı İstatistikler</h3>
            <div className="space-y-3">
              {[
                { label: "Aktif Salonlar", value: activeSalons.length, icon: CheckCircle, color: "text-emerald-400" },
                { label: "Doğrulanmış Salonlar", value: MOCK_SALONS.filter(s => s.isVerified).length, icon: CheckCircle, color: "text-blue-400" },
                { label: "Öne Çıkan Salonlar", value: MOCK_SALONS.filter(s => s.isFeatured).length, icon: Star, color: "text-primary-400" },
                { label: "Bekleyen Onay", value: pendingSalons.length, icon: Clock, color: "text-amber-400" } as const,
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between py-1.5 border-b border-slate-800 last:border-0">
                  <div className="flex items-center gap-2">
                    <item.icon className={`w-4 h-4 ${item.color}`} aria-hidden="true" />  // @ts-ignore
                    <span className="text-sm text-slate-300">{item.label}</span>
                  </div>
                  <span className="font-semibold text-white">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
