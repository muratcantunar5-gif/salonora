"use client";

import { useState } from "react";
import { Search, Filter, CheckCircle, XCircle, Clock, User, Calendar } from "lucide-react";
import { getStatusLabel, getStatusColor, formatCurrency } from "@/lib/utils";

const DEMO_APPOINTMENTS = [
  { id: "a1", date: "2025-01-20", time: "09:30", name: "Ayşe Tatlı", phone: "0532 111 22 33", service: "Saç Kesimi + Fön", staff: "Elif Kaya", price: 400, status: "CONFIRMED", duration: 75 },
  { id: "a2", date: "2025-01-20", time: "11:00", name: "Fatma Koç", phone: "0533 222 33 44", service: "Ombre", staff: "Meryem Arslan", price: 750, status: "PENDING", duration: 120 },
  { id: "a3", date: "2025-01-19", time: "14:00", name: "Selin Demir", phone: "0534 333 44 55", service: "Keratin Bakım", staff: "Zeynep Çelik", price: 1200, status: "COMPLETED", duration: 150 },
  { id: "a4", date: "2025-01-19", time: "10:00", name: "Meryem Yıldız", phone: "0535 444 55 66", service: "Saç Boyama", staff: "Elif Kaya", price: 450, status: "CANCELLED", duration: 90 },
  { id: "a5", date: "2025-01-18", time: "16:00", name: "Deniz Kaya", phone: "0536 555 66 77", service: "Gelin Başı", staff: "Elif Kaya", price: 1500, status: "COMPLETED", duration: 120 },
  { id: "a6", date: "2025-01-18", time: "09:00", name: "Lara Şahin", phone: "0537 666 77 88", service: "Röfle", staff: "Meryem Arslan", price: 600, status: "NO_SHOW", duration: 100 },
];

const STATUS_FILTERS = [
  { value: "", label: "Tümü" },
  { value: "PENDING", label: "Bekleyen" },
  { value: "CONFIRMED", label: "Onaylandı" },
  { value: "COMPLETED", label: "Tamamlandı" },
  { value: "CANCELLED", label: "İptal" },
  { value: "NO_SHOW", label: "Gelmedi" },
];

export default function PanelRandevularPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [selected, setSelected] = useState<string | null>(null);

  const filtered = DEMO_APPOINTMENTS.filter((a) => {
    const matchSearch = !search || a.name.toLowerCase().includes(search.toLowerCase()) || a.service.toLowerCase().includes(search.toLowerCase());
    const matchStatus = !statusFilter || a.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const selectedAppt = DEMO_APPOINTMENTS.find(a => a.id === selected);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display font-bold text-2xl text-accent">Randevular</h1>
        <p className="text-sand-500 text-sm mt-1">Tüm randevuları görüntüleyin ve yönetin</p>
      </div>

      {/* Filters */}
      <div className="card p-4 flex flex-wrap gap-3 items-center">
        <div className="flex items-center gap-2 flex-1 min-w-48 bg-sand-50 rounded-xl border border-sand-200 px-3 py-2">
          <Search className="w-4 h-4 text-sand-400" />
          <input type="text" placeholder="Müşteri veya hizmet ara..." className="flex-1 bg-transparent text-sm focus:outline-none text-accent placeholder:text-sand-400"
            value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <div className="flex gap-2 flex-wrap">
          {STATUS_FILTERS.map((f) => (
            <button key={f.value} onClick={() => setStatusFilter(f.value)}
              className={`px-3 py-2 rounded-xl text-xs font-medium border transition-all ${statusFilter === f.value ? "bg-primary-500 text-white border-primary-500 shadow-gold" : "bg-white border-sand-200 text-sand-600 hover:border-sand-300"}`}>
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className={`grid ${selected ? "lg:grid-cols-5" : ""} gap-6`}>
        {/* Table */}
        <div className={selected ? "lg:col-span-3" : ""}>
          <div className="card overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-sand-50 border-b border-sand-100">
                <tr>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-sand-500 uppercase tracking-wider">Tarih & Saat</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-sand-500 uppercase tracking-wider">Müşteri</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-sand-500 uppercase tracking-wider hidden md:table-cell">Hizmet</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-sand-500 uppercase tracking-wider hidden lg:table-cell">Fiyat</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-sand-500 uppercase tracking-wider">Durum</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-sand-50">
                {filtered.map((appt) => (
                  <tr key={appt.id} onClick={() => setSelected(selected === appt.id ? null : appt.id)}
                    className={`cursor-pointer hover:bg-sand-50 transition-colors ${selected === appt.id ? "bg-primary-50" : ""}`}>
                    <td className="py-3 px-4">
                      <p className="font-medium text-accent">{appt.time}</p>
                      <p className="text-xs text-sand-400">{new Date(appt.date).toLocaleDateString("tr-TR", { day: "numeric", month: "short" })}</p>
                    </td>
                    <td className="py-3 px-4">
                      <p className="font-medium text-accent">{appt.name}</p>
                      <p className="text-xs text-sand-400">{appt.staff}</p>
                    </td>
                    <td className="py-3 px-4 hidden md:table-cell">
                      <p className="text-sand-600">{appt.service}</p>
                      <p className="text-xs text-sand-400">{appt.duration} dk</p>
                    </td>
                    <td className="py-3 px-4 hidden lg:table-cell">
                      <span className="font-medium text-accent">{formatCurrency(appt.price)}</span>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${getStatusColor(appt.status)}`}>
                        {getStatusLabel(appt.status)}
                      </span>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr><td colSpan={5} className="text-center py-10 text-sand-400">Randevu bulunamadı</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Detail panel */}
        {selectedAppt && (
          <div className="lg:col-span-2 card p-5 space-y-4 h-fit">
            <div className="flex items-start justify-between">
              <h3 className="font-semibold text-accent">Randevu Detayı</h3>
              <button onClick={() => setSelected(null)} className="text-sand-400 hover:text-accent text-xs">Kapat ✕</button>
            </div>

            <div className="space-y-3 text-sm">
              {[
                { icon: User, label: "Müşteri", value: selectedAppt.name },
                { icon: Clock, label: "Telefon", value: selectedAppt.phone },
                { icon: Calendar, label: "Tarih & Saat", value: `${selectedAppt.date} ${selectedAppt.time}` },
                { icon: User, label: "Uzman", value: selectedAppt.staff },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex gap-3 items-start">
                  <Icon className="w-4 h-4 text-sand-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs text-sand-400">{label}</p>
                    <p className="font-medium text-accent">{value}</p>
                  </div>
                </div>
              ))}
              <div className="p-3 bg-sand-50 rounded-xl">
                <p className="text-xs text-sand-400 mb-1">Hizmet</p>
                <p className="font-medium text-accent">{selectedAppt.service}</p>
                <p className="text-xs text-sand-500 mt-1">{selectedAppt.duration} dakika · {formatCurrency(selectedAppt.price)}</p>
              </div>
            </div>

            {/* Actions */}
            {selectedAppt.status === "PENDING" && (
              <div className="flex gap-2 pt-2 border-t border-sand-100">
                <button className="btn-primary btn-sm flex-1 justify-center gap-1.5">
                  <CheckCircle className="w-4 h-4" /> Onayla
                </button>
                <button className="btn-secondary btn-sm flex-1 justify-center gap-1.5 text-red-500 hover:bg-red-50 hover:border-red-200">
                  <XCircle className="w-4 h-4" /> İptal Et
                </button>
              </div>
            )}
            {selectedAppt.status === "CONFIRMED" && (
              <div className="flex gap-2 pt-2 border-t border-sand-100">
                <button className="btn-primary btn-sm flex-1 justify-center gap-1.5">
                  <CheckCircle className="w-4 h-4" /> Tamamlandı
                </button>
                <button className="btn-secondary btn-sm flex-1 justify-center gap-1.5 text-red-500 hover:bg-red-50 hover:border-red-200">
                  <XCircle className="w-4 h-4" /> İptal Et
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
