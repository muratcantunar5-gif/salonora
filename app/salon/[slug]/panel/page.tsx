"use client";

import { useState, use, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  LogOut, Calendar, Clock, CheckCircle, AlertCircle,
  User, Phone, Scissors, Search,
  TrendingUp, Star, Users, Eye, MessageCircle, Check, X, RefreshCw
} from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { readAllFromStorage, setAppointmentStatus, type BookedAppointment } from "@/lib/appointment-store";
import { MOCK_SALONS, MOCK_SERVICES, MOCK_STAFF, MOCK_REVIEWS } from "@/data/mock";
import { formatCurrency, getStatusColor, getStatusLabel, formatDuration } from "@/lib/utils";
import { APP_CONFIG } from "@/config/app";

interface Props { params: Promise<{ slug: string }> }

export default function SalonPanelPage({ params }: Props) {
  const { slug } = use(params);
  const router = useRouter();
  const { user, logout } = useAuth();

  const salon = MOCK_SALONS.find(s => s.slug === slug);
  const [allAppts, setAllAppts] = useState<BookedAppointment[]>([]);
  const [statusFilter, setStatusFilter] = useState("all");
  const [dateFilter, setDateFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"randevular" | "hizmetler" | "personel" | "yorumlar">("randevular");
  const [lastRefresh, setLastRefresh] = useState(Date.now());

  // ── Load appointments directly from localStorage ───────────────────────────
  const loadAppts = useCallback(() => {
    const all = readAllFromStorage();
    setAllAppts(all);
    setLastRefresh(Date.now());
  }, []);

  // Load on mount
  useEffect(() => { loadAppts(); }, [loadAppts]);

  // Auto-refresh every 3 seconds so new bookings appear instantly
  useEffect(() => {
    const interval = setInterval(loadAppts, 3000);
    return () => clearInterval(interval);
  }, [loadAppts]);

  // Also refresh when window gains focus (user comes back from booking page)
  useEffect(() => {
    const onFocus = () => loadAppts();
    const onStorage = () => loadAppts();
    const onCustom = () => loadAppts();
    window.addEventListener("focus", onFocus);
    window.addEventListener("storage", onStorage);
    window.addEventListener("salonora_appt_added", onCustom);
    window.addEventListener("salonora_appt_updated", onCustom);
    return () => {
      window.removeEventListener("focus", onFocus);
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("salonora_appt_added", onCustom);
      window.removeEventListener("salonora_appt_updated", onCustom);
    };
  }, [loadAppts]);

  // ── Auth guard ─────────────────────────────────────────────────────────────
  useEffect(() => {
    if (!user) { router.push(`/salon/${slug}/giris`); return; }
    if (user.role === "SALON_OWNER" && user.salonSlug && user.salonSlug !== slug) {
      router.push(`/salon/${user.salonSlug}/panel`);
    }
  }, [user, slug, router]);

  if (!salon) return <div className="min-h-screen bg-sand-50 flex items-center justify-center"><p className="text-sand-400">Salon bulunamadı.</p></div>;
  if (!user) return null;

  const services = MOCK_SERVICES.filter(s => s.salonId === salon.id);
  const staff = MOCK_STAFF.filter(s => s.salonId === salon.id);
  const reviews = MOCK_REVIEWS.filter(r => r.salonId === salon.id);

  // ── Filter salon appointments ──────────────────────────────────────────────
  const salonAppts = allAppts.filter(a => a.salonId === salon.id);
  const today = new Date().toISOString().split("T")[0];

  const filtered = salonAppts.filter(a => {
    const matchStatus = statusFilter === "all" || a.status === statusFilter;
    const matchDate =
      dateFilter === "all" ? true :
      dateFilter === "today" ? a.date === today :
      dateFilter === "upcoming" ? a.date >= today :
      a.date < today;
    const matchSearch = !search ||
      a.guestName.toLowerCase().includes(search.toLowerCase()) ||
      a.services.some(s => s.name.toLowerCase().includes(search.toLowerCase()));
    return matchStatus && matchDate && matchSearch;
  });

  const sorted = [...filtered].sort((a, b) => {
    const da = `${a.date}T${a.time}`;
    const db = `${b.date}T${b.time}`;
    return da < db ? 1 : -1;
  });

  const todayAppts = salonAppts.filter(a => a.date === today);
  const pending = salonAppts.filter(a => a.status === "PENDING").length;
  const revenue = salonAppts.filter(a => a.status === "COMPLETED").reduce((s, a) => s + a.totalPrice, 0);
  const selected = salonAppts.find(a => a.id === selectedId);

  // ── Status change ──────────────────────────────────────────────────────────
  const handleStatusChange = (id: string, status: BookedAppointment["status"]) => {
    setAppointmentStatus(id, status);
    loadAppts(); // immediate UI update
  };

  return (
    <div className="min-h-screen bg-sand-50 flex flex-col">
      {/* Navbar */}
      <header className="bg-white border-b border-sand-200 sticky top-0 z-40 shadow-soft">
        <div className="container-app flex items-center justify-between h-14">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-1.5">
              <div className="w-7 h-7 gradient-gold rounded-lg flex items-center justify-center">
                <span className="text-white font-display font-bold text-xs">S</span>
              </div>
              <span className="font-display font-semibold text-accent hidden sm:block">{APP_CONFIG.logoText}</span>
            </Link>
            <span className="text-sand-300 hidden sm:block">·</span>
            <span className="font-semibold text-accent text-sm truncate max-w-40">{salon.name}</span>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={loadAppts} title="Yenile" className="btn-ghost btn-sm text-sand-400 hover:text-primary-600 flex items-center gap-1.5">
              <RefreshCw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline text-xs">Yenile</span>
            </button>
            <Link href={`/salon/${slug}`} target="_blank" className="btn-ghost btn-sm hidden sm:flex items-center gap-1.5 text-sand-500">
              <Eye className="w-3.5 h-3.5" /> Sayfayı Gör
            </Link>
            <span className="text-xs text-sand-400 hidden sm:block">{user.name}</span>
            <button onClick={() => { logout(); router.push(`/salon/${slug}/giris`); }}
              className="btn-ghost btn-sm text-red-500 hover:bg-red-50 flex items-center gap-1.5">
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Çıkış</span>
            </button>
          </div>
        </div>
      </header>

      <div className="container-app py-6 flex-1">
        {/* Salon header */}
        <div className="flex items-center gap-4 mb-6">
          <div className="w-14 h-14 rounded-2xl overflow-hidden shadow-soft flex-shrink-0 bg-sand-200">
            {salon.coverImage && <img src={salon.coverImage} alt={salon.name} className="w-full h-full object-cover" />}
          </div>
          <div>
            <h1 className="font-display font-bold text-xl text-accent">{salon.name}</h1>
            <p className="text-sand-500 text-sm">{salon.district}, {salon.city} · Yönetim Paneli</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
          {[
            { label: "Bugünkü Randevu", value: todayAppts.length, icon: Calendar, color: "bg-blue-50 text-blue-600", sub: `${todayAppts.filter(a => a.status === "CONFIRMED").length} onaylı` },
            { label: "Onay Bekleyen", value: pending, icon: Clock, color: pending > 0 ? "bg-amber-50 text-amber-600" : "bg-sand-50 text-sand-400", sub: pending > 0 ? "işlem gerekiyor" : "hepsi işlendi" },
            { label: "Toplam Personel", value: staff.length, icon: Users, color: "bg-violet-50 text-violet-600", sub: `${staff.filter(s => s.isActive).length} aktif` },
            { label: "Tamamlanan Gelir", value: formatCurrency(revenue), icon: TrendingUp, color: "bg-emerald-50 text-emerald-600", sub: "tamamlanan randevular" },
          ].map(s => (
            <div key={s.label} className="card p-4">
              <div className={`w-9 h-9 rounded-xl ${s.color} flex items-center justify-center mb-2`}>
                <s.icon className="w-4 h-4" />
              </div>
              <p className="text-lg font-bold text-accent">{s.value}</p>
              <p className="text-xs text-sand-500">{s.label}</p>
              <p className="text-xs text-sand-400 mt-0.5">{s.sub}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-sand-100 p-1 rounded-xl mb-5 w-fit overflow-x-auto">
          {[
            { key: "randevular", label: "Randevular", icon: Calendar },
            { key: "hizmetler", label: "Hizmetler", icon: Scissors },
            { key: "personel", label: "Personel", icon: Users },
            { key: "yorumlar", label: "Yorumlar", icon: Star },
          ].map(tab => (
            <button key={tab.key} onClick={() => setActiveTab(tab.key as typeof activeTab)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
                activeTab === tab.key ? "bg-white text-accent shadow-soft" : "text-sand-500 hover:text-accent"
              }`}>
              <tab.icon className="w-3.5 h-3.5" />
              {tab.label}
              {tab.key === "randevular" && pending > 0 && (
                <span className="w-5 h-5 gradient-gold text-white text-xs rounded-full flex items-center justify-center ml-0.5">{pending}</span>
              )}
            </button>
          ))}
        </div>

        {/* ── RANDEVULAR ── */}
        {activeTab === "randevular" && (
          <div className="grid lg:grid-cols-5 gap-5">
            <div className={selectedId ? "lg:col-span-3" : "lg:col-span-5"}>
              {/* Filters */}
              <div className="card p-3 mb-4 flex flex-wrap gap-2 items-center">
                <div className="flex items-center gap-2 flex-1 min-w-36 bg-sand-50 rounded-xl border border-sand-200 px-3 py-2">
                  <Search className="w-3.5 h-3.5 text-sand-400" />
                  <input type="text" placeholder="Müşteri / hizmet ara..." className="flex-1 bg-transparent text-xs focus:outline-none text-accent placeholder:text-sand-400"
                    value={search} onChange={e => setSearch(e.target.value)} />
                </div>
                <select value={dateFilter} onChange={e => setDateFilter(e.target.value)} className="input py-2 text-xs w-auto">
                  <option value="today">Bugün</option>
                  <option value="upcoming">Yaklaşan</option>
                  <option value="past">Geçmiş</option>
                  <option value="all">Tümü</option>
                </select>
                <div className="flex gap-1.5 flex-wrap">
                  {["all","PENDING","CONFIRMED","COMPLETED","CANCELLED","NO_SHOW"].map(s => (
                    <button key={s} onClick={() => setStatusFilter(s)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                        statusFilter === s ? "bg-primary-500 text-white border-primary-500 shadow-gold" : "bg-white border-sand-200 text-sand-500 hover:border-sand-300"
                      }`}>
                      {s === "all" ? "Tümü" : getStatusLabel(s)}
                    </button>
                  ))}
                </div>
              </div>

              <div className="card overflow-hidden">
                {/* Live indicator */}
                <div className="px-4 py-2 bg-emerald-50 border-b border-emerald-100 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse inline-block" />
                  <span className="text-xs text-emerald-700 font-medium">Canlı — yeni randevular otomatik görünür</span>
                  <button onClick={loadAppts} className="ml-auto text-xs text-emerald-600 hover:text-emerald-800 flex items-center gap-1">
                    <RefreshCw className="w-3 h-3" /> Yenile
                  </button>
                </div>

                {sorted.length === 0 ? (
                  <div className="text-center py-12">
                    <Calendar className="w-10 h-10 text-sand-200 mx-auto mb-3" />
                    <p className="text-sand-400 text-sm">Randevu bulunamadı</p>
                    <p className="text-sand-300 text-xs mt-1">Filtre değiştirin veya yeni randevu bekleyin</p>
                  </div>
                ) : (
                  <div className="divide-y divide-sand-50">
                    {sorted.map(appt => (
                      <div key={appt.id}
                        onClick={() => setSelectedId(selectedId === appt.id ? null : appt.id)}
                        className={`flex items-center gap-3 px-4 py-3.5 cursor-pointer hover:bg-sand-50 transition-colors ${selectedId === appt.id ? "bg-primary-50 border-l-2 border-primary-500" : ""}`}>
                        <div className="text-center flex-shrink-0 w-14">
                          <p className="font-bold text-accent text-sm">{appt.time}</p>
                          <p className="text-xs text-sand-400">
                            {new Date(appt.date + "T12:00:00").toLocaleDateString("tr-TR", { day: "numeric", month: "short" })}
                          </p>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-accent text-sm truncate">{appt.guestName}</p>
                          <p className="text-xs text-sand-500 truncate">{appt.services.map(s => s.name).join(", ")}</p>
                          <p className="text-xs text-sand-400">{appt.staffName || "İlk Müsait Uzman"}</p>
                        </div>
                        <div className="text-right flex-shrink-0 hidden sm:block">
                          <p className="font-semibold text-accent text-sm">{formatCurrency(appt.totalPrice)}</p>
                          <p className="text-xs text-sand-400">{appt.totalDuration} dk</p>
                        </div>
                        <span className={`text-xs font-medium px-2 py-1 rounded-full flex-shrink-0 ${getStatusColor(appt.status)}`}>
                          {getStatusLabel(appt.status)}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Detail panel */}
            {selected && (
              <div className="lg:col-span-2">
                <div className="card p-5 sticky top-20">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-display font-semibold text-accent">Randevu Detayı</h3>
                    <button onClick={() => setSelectedId(null)} className="text-sand-400 hover:text-accent p-1">
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold w-full justify-center mb-4 ${getStatusColor(selected.status)}`}>
                    {getStatusLabel(selected.status)}
                  </div>

                  <div className="space-y-0 mb-4">
                    {[
                      { icon: User,     label: "Müşteri",     value: selected.guestName },
                      { icon: Phone,    label: "Telefon",     value: selected.guestPhone, href: `tel:${selected.guestPhone}` },
                      { icon: Calendar, label: "Tarih & Saat",value: `${new Date(selected.date + "T12:00:00").toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" })} — ${selected.time}` },
                      { icon: Scissors, label: "Hizmet",      value: selected.services.map(s => s.name).join(", ") },
                      { icon: User,     label: "Uzman",       value: selected.staffName || "İlk Müsait Uzman" },
                      { icon: Clock,    label: "Süre",        value: `${selected.totalDuration} dakika` },
                    ].map(({ icon: Icon, label, value, href }) => (
                      <div key={label} className="flex items-start gap-3 py-2.5 border-b border-sand-100 last:border-0">
                        <Icon className="w-4 h-4 text-sand-400 mt-0.5 flex-shrink-0" />
                        <div className="min-w-0">
                          <p className="text-xs text-sand-400">{label}</p>
                          {href
                            ? <a href={href} className="font-medium text-primary-600 hover:underline text-sm">{value}</a>
                            : <p className="font-medium text-accent text-sm">{value}</p>}
                        </div>
                      </div>
                    ))}
                    {selected.notes && (
                      <div className="flex items-start gap-3 py-2.5">
                        <MessageCircle className="w-4 h-4 text-sand-400 mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="text-xs text-sand-400">Notlar</p>
                          <p className="text-sm text-sand-600 italic">{selected.notes}</p>
                        </div>
                      </div>
                    )}
                    <div className="bg-primary-50 rounded-xl p-3 flex items-center justify-between mt-2">
                      <span className="font-semibold text-accent text-sm">Toplam</span>
                      <span className="font-bold text-accent text-lg">{formatCurrency(selected.totalPrice)}</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="space-y-2">
                    {selected.status === "PENDING" && (<>
                      <button onClick={() => handleStatusChange(selected.id, "CONFIRMED")} className="btn-primary w-full justify-center gap-2">
                        <Check className="w-4 h-4" /> Onayla
                      </button>
                      <button onClick={() => handleStatusChange(selected.id, "CANCELLED")} className="btn-secondary w-full justify-center gap-2 text-red-500 hover:bg-red-50 hover:border-red-200">
                        <X className="w-4 h-4" /> İptal Et
                      </button>
                    </>)}
                    {selected.status === "CONFIRMED" && (<>
                      <button onClick={() => handleStatusChange(selected.id, "COMPLETED")} className="btn-primary w-full justify-center gap-2">
                        <CheckCircle className="w-4 h-4" /> Tamamlandı İşaretle
                      </button>
                      <button onClick={() => handleStatusChange(selected.id, "NO_SHOW")} className="btn-secondary w-full justify-center gap-2 text-amber-600 hover:bg-amber-50 hover:border-amber-200">
                        <AlertCircle className="w-4 h-4" /> Gelmedi
                      </button>
                      <button onClick={() => handleStatusChange(selected.id, "CANCELLED")} className="btn-secondary w-full justify-center gap-2 text-red-500 hover:bg-red-50 hover:border-red-200">
                        <X className="w-4 h-4" /> İptal Et
                      </button>
                    </>)}
                    {["COMPLETED","CANCELLED","NO_SHOW"].includes(selected.status) && (
                      <p className="text-center text-sand-400 text-xs py-2">Bu randevu için işlem yapılamaz.</p>
                    )}
                    <a href={`tel:${selected.guestPhone}`} className="btn-secondary w-full justify-center gap-2 mt-1">
                      <Phone className="w-4 h-4" /> Müşteriyi Ara
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* HİZMETLER */}
        {activeTab === "hizmetler" && (
          <div className="card overflow-hidden">
            <div className="px-5 py-4 border-b border-sand-100 bg-sand-50">
              <h2 className="font-semibold text-accent">Aktif Hizmetler</h2>
            </div>
            <div className="divide-y divide-sand-50">
              {services.map(service => (
                <div key={service.id} className="flex items-center gap-4 px-5 py-4">
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-accent text-sm">{service.name}</p>
                    {service.description && <p className="text-xs text-sand-400 mt-0.5">{service.description}</p>}
                    <span className="flex items-center gap-1 text-xs text-sand-400 mt-1">
                      <Clock className="w-3 h-3" />{formatDuration(service.duration)}
                    </span>
                  </div>
                  <span className="font-semibold text-accent">{formatCurrency(service.price)}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PERSONEL */}
        {activeTab === "personel" && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {staff.map(member => (
              <div key={member.id} className="card p-5">
                <div className="flex items-start gap-3">
                  {member.photo
                    ? <img src={member.photo} alt={member.name} className="w-14 h-14 rounded-xl object-cover flex-shrink-0" />
                    : <div className="w-14 h-14 gradient-gold rounded-xl flex items-center justify-center flex-shrink-0"><span className="text-white font-bold text-lg">{member.name[0]}</span></div>
                  }
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-accent">{member.name}</p>
                    {member.title && <p className="text-xs text-primary-600 mt-0.5">{member.title}</p>}
                    {member.bio && <p className="text-xs text-sand-500 mt-1 line-clamp-2">{member.bio}</p>}
                    <span className={`text-xs mt-2 inline-block px-2 py-0.5 rounded-full ${member.isActive ? "bg-emerald-50 text-emerald-600" : "bg-sand-100 text-sand-500"}`}>
                      {member.isActive ? "Aktif" : "Pasif"}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* YORUMLAR */}
        {activeTab === "yorumlar" && (
          <div>
            {reviews.length === 0 ? (
              <div className="card p-12 text-center">
                <Star className="w-12 h-12 text-sand-200 mx-auto mb-3" />
                <p className="text-sand-400">Henüz yorum yok</p>
              </div>
            ) : (
              <div className="space-y-4">
                {reviews.map(review => (
                  <div key={review.id} className="card p-5">
                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 gradient-gold rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-white text-xs font-bold">{review.user?.name?.[0] || "M"}</span>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <span className="font-medium text-accent text-sm">{review.user?.name}</span>
                          <span className="text-xs text-sand-400">{new Date(review.createdAt).toLocaleDateString("tr-TR")}</span>
                        </div>
                        <div className="flex gap-0.5 mt-1">
                          {[1,2,3,4,5].map(s => <Star key={s} className={`w-3.5 h-3.5 ${s <= review.rating ? "text-amber-400 fill-amber-400" : "text-sand-200"}`} />)}
                        </div>
                        {review.comment && <p className="text-sm text-sand-600 mt-2">{review.comment}</p>}
                        {review.ownerReply && (
                          <div className="mt-3 bg-primary-50 border border-primary-100 rounded-xl p-3">
                            <p className="text-xs font-semibold text-primary-700 mb-1 flex items-center gap-1"><MessageCircle className="w-3 h-3" /> Yanıtınız</p>
                            <p className="text-xs text-sand-600">{review.ownerReply}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
