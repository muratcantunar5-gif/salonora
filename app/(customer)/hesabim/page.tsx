import Link from "next/link";
import { Calendar, Heart, Star, ArrowRight, Clock } from "lucide-react";
import { formatCurrency, getStatusColor, getStatusLabel } from "@/lib/utils";

const upcomingAppointments = [
  { id: "1", salon: "Elvan Güzellik Salonu", service: "Saç Kesimi + Fön", date: "22 Ocak 2025", time: "14:00", price: 400, status: "CONFIRMED" },
  { id: "2", salon: "Lux Hair Salon", service: "Ombre", date: "30 Ocak 2025", time: "11:00", price: 950, status: "PENDING" },
];

const pastAppointments = [
  { id: "3", salon: "Elvan Güzellik Salonu", service: "Fön", date: "10 Ocak 2025", time: "10:00", price: 150, status: "COMPLETED", canReview: true },
  { id: "4", salon: "Milano Kuaför", service: "Balayage", date: "15 Aralık 2024", time: "13:00", price: 900, status: "COMPLETED", canReview: false },
];

export default function HesabimPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display font-bold text-2xl text-accent">Merhaba, Ayşe! 👋</h1>
        <p className="text-sand-500 text-sm mt-1">Hesabınızın genel durumu</p>
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Randevularım", value: 4, icon: Calendar, href: "/hesabim/randevularim" },
          { label: "Favorilerim", value: 3, icon: Heart, href: "/hesabim/favoriler" },
          { label: "Yorumlarım", value: 2, icon: Star, href: "/hesabim/randevularim" },
        ].map((item) => (
          <Link key={item.href} href={item.href} className="card-hover p-4 text-center">
            <div className="w-10 h-10 bg-primary-100 text-primary-600 rounded-xl flex items-center justify-center mx-auto mb-2">
              <item.icon className="w-5 h-5" />
            </div>
            <p className="text-xl font-bold text-accent">{item.value}</p>
            <p className="text-xs text-sand-500 mt-0.5">{item.label}</p>
          </Link>
        ))}
      </div>

      {/* Upcoming */}
      <div className="card overflow-hidden">
        <div className="flex items-center justify-between p-5 border-b border-sand-100">
          <h2 className="font-semibold text-accent">Yaklaşan Randevular</h2>
          <Link href="/hesabim/randevularim" className="text-sm text-primary-600 font-medium flex items-center gap-1">
            Tümü <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        {upcomingAppointments.length === 0 ? (
          <div className="text-center py-10">
            <p className="text-sand-400 text-sm">Yaklaşan randevunuz yok</p>
            <Link href="/salonlar" className="btn-primary btn-sm mt-3 inline-flex">Randevu Al</Link>
          </div>
        ) : (
          <div className="divide-y divide-sand-50">
            {upcomingAppointments.map((appt) => (
              <div key={appt.id} className="flex items-start gap-4 p-5">
                <div className="w-12 h-12 bg-primary-100 rounded-xl flex flex-col items-center justify-center flex-shrink-0">
                  <span className="text-xs font-bold text-primary-700">{appt.date.split(" ")[0]}</span>
                  <span className="text-xs text-primary-500">{appt.date.split(" ")[1]}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-accent text-sm">{appt.salon}</p>
                  <p className="text-xs text-sand-500 mt-0.5">{appt.service}</p>
                  <div className="flex items-center gap-3 mt-1.5">
                    <span className="flex items-center gap-1 text-xs text-sand-400">
                      <Clock className="w-3 h-3" /> {appt.time}
                    </span>
                    <span className="text-xs font-medium text-accent">{formatCurrency(appt.price)}</span>
                  </div>
                </div>
                <span className={`text-xs font-medium px-2.5 py-1 rounded-full flex-shrink-0 ${getStatusColor(appt.status)}`}>
                  {getStatusLabel(appt.status)}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Review CTA */}
      {pastAppointments.some(a => a.canReview) && (
        <div className="card p-5 bg-primary-50 border-primary-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary-500 rounded-xl flex items-center justify-center flex-shrink-0">
              <Star className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1">
              <p className="font-semibold text-accent text-sm">Deneyiminizi paylaşın</p>
              <p className="text-xs text-sand-500">Son randevunuz için yorum bırakabilirsiniz</p>
            </div>
            <Link href="/hesabim/randevularim" className="btn-primary btn-sm">Yorum Yaz</Link>
          </div>
        </div>
      )}
    </div>
  );
}
