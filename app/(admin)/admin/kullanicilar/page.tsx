"use client";
import { useState } from "react";
import { Search, Shield, User, Store } from "lucide-react";
const DEMO_USERS = [
  { id: "1", name: "Platform Yöneticisi", email: "admin@salonora.com", role: "ADMIN", createdAt: "2024-01-01", status: "active" },
  { id: "2", name: "Elvan Kaya", email: "salon@salonora.com", role: "SALON_OWNER", createdAt: "2024-03-10", status: "active" },
  { id: "3", name: "Ayşe Tatlı", email: "musteri@salonora.com", role: "CUSTOMER", createdAt: "2024-05-15", status: "active" },
  { id: "4", name: "Fatma Koç", email: "fatma@example.com", role: "CUSTOMER", createdAt: "2024-07-20", status: "active" },
  { id: "5", name: "Can Yıldız", email: "can@salonmilano.com", role: "SALON_OWNER", createdAt: "2024-08-01", status: "active" },
];
const ROLE_ICONS: Record<string, React.ReactNode> = {
  ADMIN: <Shield className="w-3.5 h-3.5 text-red-400" />,
  SALON_OWNER: <Store className="w-3.5 h-3.5 text-blue-400" />,
  CUSTOMER: <User className="w-3.5 h-3.5 text-slate-400" />,
};
const ROLE_LABELS: Record<string, string> = { ADMIN: "Admin", SALON_OWNER: "Salon Sahibi", CUSTOMER: "Müşteri" };
export default function KullanicilarPage() {
  const [search, setSearch] = useState("");
  const filtered = DEMO_USERS.filter(u => !search || u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase()));
  return (
    <div className="space-y-6">
      <div><h1 className="font-display font-bold text-2xl text-white">Kullanıcılar</h1><p className="text-slate-400 text-sm mt-1">{DEMO_USERS.length} kayıtlı kullanıcı</p></div>
      <div className="flex items-center gap-2 bg-slate-800 rounded-xl border border-slate-700 px-3 py-2.5 max-w-sm">
        <Search className="w-4 h-4 text-slate-400" /><input type="text" placeholder="Ad veya e-posta ara..." className="flex-1 bg-transparent text-sm focus:outline-none text-white placeholder:text-slate-500" value={search} onChange={e => setSearch(e.target.value)} />
      </div>
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-800/50 border-b border-slate-800">
            <tr>{["Kullanıcı","E-posta","Rol","Kayıt Tarihi","İşlem"].map(h => <th key={h} className="text-left py-3.5 px-5 text-xs font-semibold text-slate-400 uppercase tracking-wider">{h}</th>)}</tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filtered.map(user => (
              <tr key={user.id} className="hover:bg-slate-800/30 transition-colors">
                <td className="py-4 px-5"><p className="font-medium text-white">{user.name}</p></td>
                <td className="py-4 px-5 text-slate-300">{user.email}</td>
                <td className="py-4 px-5"><span className="flex items-center gap-1.5 text-xs font-medium text-slate-300">{ROLE_ICONS[user.role]}{ROLE_LABELS[user.role]}</span></td>
                <td className="py-4 px-5 text-slate-400 text-xs">{new Date(user.createdAt).toLocaleDateString("tr-TR")}</td>
                <td className="py-4 px-5"><button className="text-xs text-primary-400 hover:text-primary-300 font-medium">Düzenle</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
