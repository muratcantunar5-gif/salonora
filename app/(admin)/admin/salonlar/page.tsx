"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, Search, CheckCircle, XCircle, Star, Eye, Shield, Sparkles, ChevronRight, Pencil } from "lucide-react";
import { MOCK_SALONS } from "@/data/mock";
import { getSalonStatusLabel } from "@/lib/utils";

export default function AdminSalonlarPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  const filtered = MOCK_SALONS.filter((s) => {
    const matchSearch = !search || s.name.toLowerCase().includes(search.toLowerCase()) || s.city.toLowerCase().includes(search.toLowerCase());
    const matchStatus = !statusFilter || s.status === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display font-bold text-2xl text-white">Salonlar</h1>
          <p className="text-slate-400 text-sm mt-1">{MOCK_SALONS.length} salon platformda kayıtlı</p>
        </div>
        {/* ── Aktif Salon Ekle butonu ── */}
        <Link
          href="/admin/salonlar/yeni"
          className="inline-flex items-center gap-2 bg-primary-500 hover:bg-primary-600 text-white px-4 py-2.5 rounded-xl text-sm font-medium transition-colors shadow-gold"
        >
          <Plus className="w-4 h-4" /> Salon Ekle
        </Link>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <div className="flex items-center gap-2 flex-1 min-w-48 bg-slate-800 rounded-xl border border-slate-700 px-3 py-2.5">
          <Search className="w-4 h-4 text-slate-400" />
          <input type="text" placeholder="Salon adı veya şehir ara..." className="flex-1 bg-transparent text-sm focus:outline-none text-white placeholder:text-slate-500"
            value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        {["", "ACTIVE", "PENDING_APPROVAL", "DRAFT", "SUSPENDED"].map((s) => (
          <button key={s} onClick={() => setStatusFilter(s)}
            className={`px-3 py-2 rounded-xl text-xs font-medium border transition-all ${
              statusFilter === s ? "bg-primary-500 text-white border-primary-500" : "bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-600 hover:text-white"
            }`}>
            {s === "" ? "Tümü" : getSalonStatusLabel(s)}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-800/50 border-b border-slate-800">
            <tr>
              <th className="text-left py-3.5 px-5 text-xs font-semibold text-slate-400 uppercase tracking-wider">Salon</th>
              <th className="text-left py-3.5 px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider hidden md:table-cell">Şehir</th>
              <th className="text-left py-3.5 px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider hidden lg:table-cell">Puan</th>
              <th className="text-left py-3.5 px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Durum</th>
              <th className="text-left py-3.5 px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider hidden sm:table-cell">Rozetler</th>
              <th className="py-3.5 px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider text-center">İşlemler</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filtered.map((salon) => (
              <tr key={salon.id} className="hover:bg-slate-800/30 transition-colors">
                <td className="py-4 px-5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-slate-800 overflow-hidden flex-shrink-0">
                      {salon.coverImage && <img src={salon.coverImage} alt={salon.name} className="w-full h-full object-cover" />}
                    </div>
                    <div>
                      <p className="font-medium text-white">{salon.name}</p>
                      <p className="text-xs text-slate-500">{salon.phone}</p>
                    </div>
                  </div>
                </td>
                <td className="py-4 px-4 hidden md:table-cell text-slate-300 text-sm">
                  {salon.district}, {salon.city}
                </td>
                <td className="py-4 px-4 hidden lg:table-cell">
                  <div className="flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                    <span className="text-sm font-medium text-white">{salon.avgRating.toFixed(1)}</span>
                    <span className="text-slate-500 text-xs">({salon.reviewCount})</span>
                  </div>
                </td>
                <td className="py-4 px-4">
                  <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                    salon.status === "ACTIVE" ? "bg-emerald-400/10 text-emerald-400" :
                    salon.status === "PENDING_APPROVAL" ? "bg-amber-400/10 text-amber-400" :
                    salon.status === "DRAFT" ? "bg-slate-700 text-slate-400" :
                    "bg-red-400/10 text-red-400"
                  }`}>
                    {getSalonStatusLabel(salon.status)}
                  </span>
                </td>
                <td className="py-4 px-4 hidden sm:table-cell">
                  <div className="flex gap-1.5">
                    {salon.isVerified && (
                      <span title="Doğrulanmış" className="w-6 h-6 rounded-full bg-blue-400/10 flex items-center justify-center">
                        <Shield className="w-3.5 h-3.5 text-blue-400" />
                      </span>
                    )}
                    {salon.isFeatured && (
                      <span title="Öne Çıkan" className="w-6 h-6 rounded-full bg-primary-400/10 flex items-center justify-center">
                        <Sparkles className="w-3.5 h-3.5 text-primary-400" />
                      </span>
                    )}
                  </div>
                </td>
                <td className="py-4 px-4">
                  <div className="flex items-center gap-1.5 justify-center">
                    {/* Detay / Yönet */}
                    <Link href={`/admin/salonlar/${salon.id}`}
                      className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 px-2.5 py-1.5 rounded-lg transition-colors"
                      title="Detay">
                      <Eye className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Detay</span>
                    </Link>

                    {/* ── Düzenle butonu ── */}
                    <Link href={`/admin/salonlar/${salon.id}/duzenle`}
                      className="inline-flex items-center gap-1 text-xs text-primary-400 hover:text-white bg-primary-500/10 hover:bg-primary-500/20 border border-primary-500/20 hover:border-primary-500/40 px-2.5 py-1.5 rounded-lg transition-colors"
                      title="Düzenle">
                      <Pencil className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Düzenle</span>
                    </Link>

                    {/* Hızlı durum değiştir */}
                    {salon.status !== "ACTIVE" ? (
                      <button title="Yayınla" className="p-1.5 rounded-lg hover:bg-emerald-500/20 text-emerald-400 transition-colors">
                        <CheckCircle className="w-4 h-4" />
                      </button>
                    ) : (
                      <button title="Askıya Al" className="p-1.5 rounded-lg hover:bg-red-500/20 text-red-400 transition-colors">
                        <XCircle className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan={6} className="text-center py-12 text-slate-500">Sonuç bulunamadı</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
