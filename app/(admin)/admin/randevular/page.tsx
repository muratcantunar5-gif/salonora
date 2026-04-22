import { Calendar, CheckCircle, Clock, XCircle } from "lucide-react";
import { getStatusLabel, getStatusColor, formatCurrency } from "@/lib/utils";
const APPTS = [
  { id: "1", salon: "Elvan Güzellik Salonu", customer: "Ayşe Tatlı", service: "Saç Kesimi + Fön", date: "20 Oca 2025", time: "09:30", price: 400, status: "CONFIRMED" },
  { id: "2", salon: "Milano Kuaför", customer: "Fatma Koç", service: "Ombre", date: "20 Oca 2025", time: "11:00", price: 850, status: "PENDING" },
  { id: "3", salon: "Lux Hair Salon", customer: "Selin Demir", service: "Gelin Başı", date: "19 Oca 2025", time: "10:00", price: 1800, status: "COMPLETED" },
  { id: "4", salon: "Anka Kuaför", customer: "Meryem Yıldız", service: "Keratin Bakım", date: "18 Oca 2025", time: "14:00", price: 1200, status: "CANCELLED" },
];
export default function AdminRandevularPage() {
  const counts = { total: APPTS.length, pending: APPTS.filter(a => a.status === "PENDING").length, confirmed: APPTS.filter(a => a.status === "CONFIRMED").length, completed: APPTS.filter(a => a.status === "COMPLETED").length };
  return (
    <div className="space-y-6">
      <div><h1 className="font-display font-bold text-2xl text-white">Randevular</h1><p className="text-slate-400 text-sm mt-1">Platform genelindeki tüm randevular</p></div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[{label:"Toplam",val:counts.total,icon:Calendar,c:"text-blue-400 bg-blue-400/10"},{label:"Bekleyen",val:counts.pending,icon:Clock,c:"text-amber-400 bg-amber-400/10"},{label:"Onaylı",val:counts.confirmed,icon:CheckCircle,c:"text-emerald-400 bg-emerald-400/10"},{label:"Tamamlanan",val:counts.completed,icon:CheckCircle,c:"text-primary-400 bg-primary-400/10"}].map(s => (
          <div key={s.label} className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
            <div className={`w-9 h-9 rounded-xl ${s.c} flex items-center justify-center mb-3`}><s.icon className="w-4.5 h-4.5" /></div>
            <p className="text-2xl font-bold text-white">{s.val}</p><p className="text-xs text-slate-400 mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-800/50 border-b border-slate-800"><tr>{["Salon","Müşteri","Hizmet","Tarih","Fiyat","Durum"].map(h => <th key={h} className="text-left py-3.5 px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">{h}</th>)}</tr></thead>
          <tbody className="divide-y divide-slate-800">{APPTS.map(a => (
            <tr key={a.id} className="hover:bg-slate-800/30"><td className="py-3.5 px-4 font-medium text-white text-sm">{a.salon}</td><td className="py-3.5 px-4 text-slate-300">{a.customer}</td><td className="py-3.5 px-4 text-slate-400">{a.service}</td><td className="py-3.5 px-4 text-slate-400">{a.date} {a.time}</td><td className="py-3.5 px-4 text-white font-medium">{formatCurrency(a.price)}</td><td className="py-3.5 px-4"><span className={`text-xs font-medium px-2.5 py-1 rounded-full ${getStatusColor(a.status)}`}>{getStatusLabel(a.status)}</span></td></tr>
          ))}</tbody>
        </table>
      </div>
    </div>
  );
}
