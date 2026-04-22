import { Calendar, Users, Star, TrendingUp, Clock, CheckCircle, XCircle, AlertCircle } from "lucide-react";
import { formatCurrency, getStatusLabel, getStatusColor } from "@/lib/utils";

const stats = [
  { label: "Bugünkü Randevular", value: "8", icon: Calendar, color: "bg-blue-50 text-blue-600", change: "+2" },
  { label: "Bu Ay Gelir", value: "₺24.800", icon: TrendingUp, color: "bg-emerald-50 text-emerald-600", change: "+12%" },
  { label: "Ortalama Puan", value: "4.8", icon: Star, color: "bg-amber-50 text-amber-600", change: "+0.1" },
  { label: "Toplam Müşteri", value: "312", icon: Users, color: "bg-violet-50 text-violet-600", change: "+18" },
];

const todayAppointments = [
  { id: "1", time: "09:30", name: "Ayşe Tatlı", service: "Saç Kesimi + Fön", staff: "Elif Kaya", status: "CONFIRMED", duration: 75 },
  { id: "2", time: "10:45", name: "Fatma Koç", service: "Ombre", staff: "Meryem Arslan", status: "CONFIRMED", duration: 135 },
  { id: "3", time: "13:00", name: "Selin Aydın", service: "Saç Boyama", staff: "Elif Kaya", status: "PENDING", duration: 100 },
  { id: "4", time: "14:30", name: "Meryem Güler", service: "Keratin Bakım", staff: "Zeynep Çelik", status: "CONFIRMED", duration: 150 },
  { id: "5", time: "16:00", name: "Deniz Yıldız", service: "Fön", staff: "Elif Kaya", status: "PENDING", duration: 30 },
];

export default function PanelPage() {
  const now = new Date();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="font-display font-bold text-2xl text-accent">Genel Bakış</h1>
        <p className="text-sand-500 text-sm mt-1">
          {now.toLocaleDateString("tr-TR", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className="card p-5">
            <div className="flex items-start justify-between">
              <div className={`w-10 h-10 rounded-xl ${stat.color} flex items-center justify-center`}>
                <stat.icon className="w-5 h-5" />
              </div>
              <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                {stat.change}
              </span>
            </div>
            <div className="mt-3">
              <p className="text-2xl font-bold text-accent">{stat.value}</p>
              <p className="text-xs text-sand-500 mt-0.5">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Today's appointments */}
        <div className="lg:col-span-2 card overflow-hidden">
          <div className="flex items-center justify-between p-5 border-b border-sand-100">
            <h2 className="font-semibold text-accent">Bugünkü Randevular</h2>
            <a href="/panel/randevular" className="text-sm text-primary-600 hover:text-primary-700 font-medium">Tümünü Gör →</a>
          </div>
          <div className="divide-y divide-sand-100">
            {todayAppointments.map((appt) => (
              <div key={appt.id} className="flex items-center gap-4 px-5 py-4">
                <div className="text-center flex-shrink-0 w-14">
                  <p className="font-bold text-accent text-sm">{appt.time}</p>
                  <p className="text-xs text-sand-400">{appt.duration} dk</p>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-accent text-sm truncate">{appt.name}</p>
                  <p className="text-xs text-sand-500 mt-0.5">{appt.service}</p>
                  <p className="text-xs text-sand-400 flex items-center gap-1 mt-0.5">
                    <Users className="w-3 h-3" /> {appt.staff}
                  </p>
                </div>
                <span className={`text-xs font-medium px-2.5 py-1 rounded-full flex-shrink-0 ${getStatusColor(appt.status)}`}>
                  {getStatusLabel(appt.status)}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick stats / revenue */}
        <div className="space-y-4">
          <div className="card p-5">
            <h2 className="font-semibold text-accent mb-4">Bu Hafta Özet</h2>
            <div className="space-y-3">
              {[
                { label: "Tamamlanan", value: 23, icon: CheckCircle, color: "text-emerald-500" },
                { label: "Bekleyen", value: 5, icon: Clock, color: "text-amber-500" },
                { label: "İptal Edilen", value: 2, icon: XCircle, color: "text-red-500" },
                { label: "Gelmedi", value: 1, icon: AlertCircle, color: "text-gray-400" },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <item.icon className={`w-4 h-4 ${item.color}`} />
                    <span className="text-sm text-sand-600">{item.label}</span>
                  </div>
                  <span className="font-semibold text-accent">{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="card p-5">
            <h2 className="font-semibold text-accent mb-4">Gelir Özeti</h2>
            <div className="space-y-2">
              {[
                { label: "Bugün", value: formatCurrency(3200) },
                { label: "Bu hafta", value: formatCurrency(14800) },
                { label: "Bu ay", value: formatCurrency(24800) },
              ].map((r) => (
                <div key={r.label} className="flex justify-between items-center py-1.5 border-b border-sand-100 last:border-0">
                  <span className="text-sm text-sand-500">{r.label}</span>
                  <span className="font-semibold text-accent">{r.value}</span>
                </div>
              ))}
            </div>
            <p className="text-xs text-sand-400 mt-3 p-2 bg-sand-50 rounded-lg">
              💡 Tahmini gelir; gerçek ödeme entegrasyonu yakında.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
