"use client";

import { useState, use } from "react";
import Link from "next/link";
import {
  ChevronLeft, CheckCircle, XCircle, Shield, Sparkles, Star,
  MapPin, Phone, Mail, Globe, User, Calendar, Clock, Scissors,
  Users, Edit, Eye, AlertTriangle, ToggleLeft, ToggleRight,
  MessageCircle, TrendingUp, Save
} from "lucide-react";
import { MOCK_SALONS, MOCK_SERVICES, MOCK_STAFF, MOCK_REVIEWS, getSalonHours } from "@/data/mock";
import { formatCurrency, formatDuration, getDayName, getStatusColor, getStatusLabel, getSalonStatusLabel } from "@/lib/utils";

const DEMO_APPOINTMENTS = [
  { id: "a1", date: "20 Oca 2025", time: "09:30", customer: "Ayşe Tatlı", service: "Saç Kesimi + Fön", staff: "Elif Kaya", price: 400, status: "CONFIRMED" },
  { id: "a2", date: "20 Oca 2025", time: "11:00", customer: "Fatma Koç", service: "Ombre", staff: "Meryem Arslan", price: 750, status: "PENDING" },
  { id: "a3", date: "19 Oca 2025", time: "14:00", customer: "Selin Demir", service: "Keratin Bakım", staff: "Zeynep Çelik", price: 1200, status: "COMPLETED" },
  { id: "a4", date: "19 Oca 2025", time: "10:00", customer: "Meryem Yıldız", service: "Saç Boyama", staff: "Elif Kaya", price: 450, status: "CANCELLED" },
];

interface Props {
  params: Promise<{ salonId: string }>;
}

export default function AdminSalonDetailPage({ params }: Props) {
  const { salonId } = use(params);
  const salon = MOCK_SALONS.find(s => s.id === salonId) || MOCK_SALONS[0];
  const services = MOCK_SERVICES.filter(s => s.salonId === salon.id);
  const staff = MOCK_STAFF.filter(s => s.salonId === salon.id);
  const reviews = MOCK_REVIEWS.filter(r => r.salonId === salon.id);
  const hours = getSalonHours(salon.id);

  const [status, setStatus] = useState(salon.status);
  const [isVerified, setIsVerified] = useState(salon.isVerified);
  const [isFeatured, setIsFeatured] = useState(salon.isFeatured);
  const [activeTab, setActiveTab] = useState<"genel" | "randevular" | "hizmetler" | "personel" | "saatler" | "yorumlar">("genel");
  const [saved, setSaved] = useState(false);

  const saveChanges = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const tabs = [
    { key: "genel", label: "Genel Bilgi", icon: Eye },
    { key: "randevular", label: "Randevular", icon: Calendar },
    { key: "hizmetler", label: "Hizmetler", icon: Scissors },
    { key: "personel", label: "Personel", icon: Users },
    { key: "saatler", label: "Çalışma Saatleri", icon: Clock },
    { key: "yorumlar", label: "Yorumlar", icon: Star },
  ] as const;

  return (
    <div className="space-y-6">
      {/* Back + Header */}
      <div className="flex items-start gap-4">
        <Link href="/admin/salonlar" className="mt-1 p-2 rounded-xl bg-slate-800 hover:bg-slate-700 transition-colors text-slate-400 hover:text-white flex-shrink-0">
          <ChevronLeft className="w-5 h-5" />
        </Link>
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
              status === "ACTIVE" ? "bg-emerald-400/10 text-emerald-400" :
              status === "PENDING_APPROVAL" ? "bg-amber-400/10 text-amber-400" :
              "bg-slate-700 text-slate-400"
            }`}>{getSalonStatusLabel(status)}</span>
            {isVerified && <span className="text-xs px-2.5 py-1 rounded-full bg-blue-400/10 text-blue-400 flex items-center gap-1"><Shield className="w-3 h-3" /> Doğrulanmış</span>}
            {isFeatured && <span className="text-xs px-2.5 py-1 rounded-full bg-primary-400/10 text-primary-400 flex items-center gap-1"><Sparkles className="w-3 h-3" /> Öne Çıkan</span>}
          </div>
          <h1 className="font-display font-bold text-2xl text-white">{salon.name}</h1>
          <p className="text-slate-400 text-sm flex items-center gap-1 mt-0.5">
            <MapPin className="w-3.5 h-3.5" /> {salon.district}, {salon.city}
          </p>
        </div>

        {/* Quick action buttons */}
        <div className="flex gap-2 flex-shrink-0 flex-wrap justify-end">
          {status !== "ACTIVE" ? (
            <button onClick={() => { setStatus("ACTIVE"); saveChanges(); }}
              className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-medium px-4 py-2 rounded-xl transition-colors">
              <CheckCircle className="w-4 h-4" /> Yayınla
            </button>
          ) : (
            <button onClick={() => { setStatus("SUSPENDED"); saveChanges(); }}
              className="inline-flex items-center gap-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 text-sm font-medium px-4 py-2 rounded-xl transition-colors">
              <XCircle className="w-4 h-4" /> Askıya Al
            </button>
          )}
          <Link href={`/salon/${salon.slug}`} target="_blank"
            className="inline-flex items-center gap-2 bg-slate-700 hover:bg-slate-600 text-slate-300 text-sm font-medium px-4 py-2 rounded-xl transition-colors">
            <Eye className="w-4 h-4" /> Siteyi Gör
          </Link>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Ortalama Puan", value: salon.avgRating.toFixed(1), sub: `${salon.reviewCount} yorum`, icon: Star, color: "text-amber-400 bg-amber-400/10" },
          { label: "Toplam Hizmet", value: services.length, sub: `${services.filter(s => s.isActive).length} aktif`, icon: Scissors, color: "text-blue-400 bg-blue-400/10" },
          { label: "Personel", value: staff.length, sub: `${staff.filter(s => s.isActive).length} aktif`, icon: Users, color: "text-violet-400 bg-violet-400/10" },
          { label: "Bu Ay Randevu", value: 42, sub: "₺18.400 tahmini", icon: TrendingUp, color: "text-emerald-400 bg-emerald-400/10" },
        ].map(s => (
          <div key={s.label} className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
            <div className={`w-9 h-9 rounded-xl ${s.color} flex items-center justify-center mb-3`}>
              <s.icon className="w-4.5 h-4.5" />
            </div>
            <p className="text-2xl font-bold text-white">{s.value}</p>
            <p className="text-xs text-slate-400 mt-0.5">{s.label}</p>
            <p className="text-xs text-slate-500 mt-0.5">{s.sub}</p>
          </div>
        ))}
      </div>

      {/* Admin Controls Card */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
        <h2 className="font-semibold text-white mb-4 flex items-center gap-2">
          <Shield className="w-4 h-4 text-primary-400" /> Admin Kontrolleri
        </h2>
        <div className="grid sm:grid-cols-3 gap-4">
          {/* Status */}
          <div>
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">Yayın Durumu</label>
            <select
              value={status}
              onChange={e => setStatus(e.target.value as typeof status)}
              className="w-full bg-slate-800 border border-slate-700 text-white text-sm rounded-xl px-3 py-2.5 focus:outline-none focus:border-primary-500"
            >
              <option value="DRAFT">Taslak</option>
              <option value="PENDING_APPROVAL">Onay Bekliyor</option>
              <option value="ACTIVE">Yayında</option>
              <option value="SUSPENDED">Askıya Alındı</option>
            </select>
          </div>

          {/* Verified toggle */}
          <div>
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">Doğrulanmış Rozeti</label>
            <button
              onClick={() => setIsVerified(!isVerified)}
              className={`flex items-center gap-3 w-full px-4 py-2.5 rounded-xl border transition-all text-sm font-medium ${
                isVerified
                  ? "bg-blue-500/10 border-blue-500/40 text-blue-400"
                  : "bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-600"
              }`}
            >
              {isVerified
                ? <><ToggleRight className="w-5 h-5" /> Doğrulanmış</>
                : <><ToggleLeft className="w-5 h-5" /> Doğrulanmamış</>
              }
            </button>
          </div>

          {/* Featured toggle */}
          <div>
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">Öne Çıkan</label>
            <button
              onClick={() => setIsFeatured(!isFeatured)}
              className={`flex items-center gap-3 w-full px-4 py-2.5 rounded-xl border transition-all text-sm font-medium ${
                isFeatured
                  ? "bg-primary-500/10 border-primary-500/40 text-primary-400"
                  : "bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-600"
              }`}
            >
              {isFeatured
                ? <><ToggleRight className="w-5 h-5" /> Öne Çıkan</>
                : <><ToggleLeft className="w-5 h-5" /> Normal</>
              }
            </button>
          </div>
        </div>

        <div className="flex items-center gap-3 mt-4 pt-4 border-t border-slate-800">
          <button onClick={saveChanges}
            className="inline-flex items-center gap-2 bg-primary-500 hover:bg-primary-600 text-white text-sm font-medium px-5 py-2.5 rounded-xl transition-colors shadow-gold">
            <Save className="w-4 h-4" />
            {saved ? "Kaydedildi ✓" : "Değişiklikleri Kaydet"}
          </button>
          {saved && <span className="text-xs text-emerald-400 flex items-center gap-1"><CheckCircle className="w-3.5 h-3.5" /> Değişiklikler uygulandı</span>}
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
        {/* Tab nav */}
        <div className="flex overflow-x-auto border-b border-slate-800 scrollbar-hide">
          {tabs.map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex items-center gap-2 px-5 py-3.5 text-sm font-medium whitespace-nowrap transition-all flex-shrink-0 ${
                activeTab === tab.key
                  ? "text-primary-400 border-b-2 border-primary-500 bg-primary-500/5"
                  : "text-slate-400 hover:text-white hover:bg-slate-800/50"
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        <div className="p-6">
          {/* Genel */}
          {activeTab === "genel" && (
            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">İletişim Bilgileri</h3>
                  <div className="space-y-3">
                    {[
                      { icon: Phone, label: "Telefon", value: salon.phone },
                      { icon: Mail, label: "E-posta", value: salon.email || "—" },
                      { icon: Globe, label: "Web Sitesi", value: salon.website || "—" },
                      { icon: MapPin, label: "Adres", value: salon.address },
                    ].map(({ icon: Icon, label, value }) => (
                      <div key={label} className="flex items-start gap-3 text-sm">
                        <Icon className="w-4 h-4 text-slate-500 mt-0.5 flex-shrink-0" />
                        <div>
                          <span className="text-slate-500 text-xs">{label}</span>
                          <p className="text-slate-200">{value}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Salon Hakkında</h3>
                  <p className="text-slate-300 text-sm leading-relaxed">{salon.about || "Açıklama yok."}</p>
                </div>
              </div>

              {/* Gallery preview */}
              {salon.galleryImages.length > 0 && (
                <div>
                  <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Galeri</h3>
                  <div className="grid grid-cols-4 gap-2">
                    {[salon.coverImage, ...salon.galleryImages].filter(Boolean).slice(0, 8).map((img, i) => (
                      <div key={i} className="aspect-square rounded-xl overflow-hidden bg-slate-800">
                        <img src={img!} alt={`Foto ${i+1}`} className="w-full h-full object-cover" />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Randevular */}
          {activeTab === "randevular" && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-white">Son Randevular</h3>
                <span className="text-xs text-slate-400">Son 7 gün</span>
              </div>
              <div className="space-y-2">
                {DEMO_APPOINTMENTS.map(appt => (
                  <div key={appt.id} className="flex items-center gap-4 p-4 bg-slate-800 rounded-xl">
                    <div className="text-center flex-shrink-0 w-16">
                      <p className="font-bold text-white text-sm">{appt.time}</p>
                      <p className="text-xs text-slate-400">{appt.date}</p>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-white text-sm">{appt.customer}</p>
                      <p className="text-xs text-slate-400">{appt.service} · {appt.staff}</p>
                    </div>
                    <p className="font-semibold text-white text-sm flex-shrink-0">{formatCurrency(appt.price)}</p>
                    <span className={`text-xs font-medium px-2.5 py-1 rounded-full flex-shrink-0 ${getStatusColor(appt.status)}`}>
                      {getStatusLabel(appt.status)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Hizmetler */}
          {activeTab === "hizmetler" && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-white">{services.length} Hizmet</h3>
                <span className="text-xs text-slate-400">{services.filter(s => s.isActive).length} aktif, {services.filter(s => !s.isActive).length} pasif</span>
              </div>
              <div className="space-y-2">
                {services.map(service => (
                  <div key={service.id} className="flex items-center gap-4 p-4 bg-slate-800 rounded-xl">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="font-medium text-white text-sm">{service.name}</p>
                        {!service.isActive && <span className="text-xs bg-slate-700 text-slate-400 px-2 py-0.5 rounded-full">Pasif</span>}
                      </div>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-xs text-slate-400 flex items-center gap-1"><Clock className="w-3 h-3" />{formatDuration(service.duration)}</span>
                        {service.description && <span className="text-xs text-slate-500">{service.description}</span>}
                      </div>
                    </div>
                    <p className="font-semibold text-primary-400 flex-shrink-0">{formatCurrency(service.price)}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Personel */}
          {activeTab === "personel" && (
            <div>
              <h3 className="font-semibold text-white mb-4">{staff.length} Personel</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {staff.map(member => (
                  <div key={member.id} className="flex items-start gap-4 p-4 bg-slate-800 rounded-xl">
                    {member.photo
                      ? <img src={member.photo} alt={member.name} className="w-12 h-12 rounded-xl object-cover flex-shrink-0" />
                      : <div className="w-12 h-12 gradient-gold rounded-xl flex items-center justify-center flex-shrink-0"><span className="text-white font-bold">{member.name[0]}</span></div>
                    }
                    <div className="min-w-0">
                      <p className="font-semibold text-white text-sm">{member.name}</p>
                      {member.title && <p className="text-xs text-primary-400 mt-0.5">{member.title}</p>}
                      {member.bio && <p className="text-xs text-slate-400 mt-1 line-clamp-2">{member.bio}</p>}
                      <span className={`text-xs mt-2 inline-block px-2 py-0.5 rounded-full ${member.isActive ? "bg-emerald-400/10 text-emerald-400" : "bg-slate-700 text-slate-400"}`}>
                        {member.isActive ? "Aktif" : "Pasif"}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Çalışma Saatleri */}
          {activeTab === "saatler" && (
            <div>
              <h3 className="font-semibold text-white mb-4">Haftalık Çalışma Saatleri</h3>
              <div className="grid sm:grid-cols-2 gap-2">
                {hours.map(h => {
                  const today = new Date().getDay();
                  const isToday = h.dayOfWeek === today;
                  return (
                    <div key={h.dayOfWeek} className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm ${isToday ? "bg-primary-500/10 border border-primary-500/30" : "bg-slate-800"}`}>
                      <span className={`font-medium ${isToday ? "text-primary-300" : "text-slate-200"}`}>
                        {getDayName(h.dayOfWeek)} {isToday && <span className="text-xs opacity-70">(Bugün)</span>}
                      </span>
                      {h.isOpen
                        ? <span className={isToday ? "text-primary-300 font-semibold" : "text-slate-300"}>{h.openTime} – {h.closeTime}</span>
                        : <span className="text-red-400 font-medium">Kapalı</span>
                      }
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Yorumlar */}
          {activeTab === "yorumlar" && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-white">{reviews.length} Yorum</h3>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                  <span className="text-white font-semibold">{salon.avgRating.toFixed(1)}</span>
                  <span className="text-slate-400 text-sm">ortalama</span>
                </div>
              </div>
              {reviews.length === 0 ? (
                <p className="text-slate-400 text-sm text-center py-8">Henüz yorum yok.</p>
              ) : (
                <div className="space-y-4">
                  {reviews.map(review => (
                    <div key={review.id} className="p-4 bg-slate-800 rounded-xl">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 gradient-gold rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-white text-xs font-bold">{review.user?.name?.[0] || "M"}</span>
                          </div>
                          <div>
                            <p className="font-medium text-white text-sm">{review.user?.name || "Müşteri"}</p>
                            <div className="flex gap-0.5 mt-0.5">
                              {[1,2,3,4,5].map(s => (
                                <Star key={s} className={`w-3 h-3 ${s <= review.rating ? "text-amber-400 fill-amber-400" : "text-slate-600"}`} />
                              ))}
                            </div>
                          </div>
                        </div>
                        <div className="flex gap-2 flex-shrink-0">
                          {review.isPublished
                            ? <button className="text-xs bg-red-500/20 text-red-400 hover:bg-red-500/30 px-3 py-1 rounded-lg transition-colors">Gizle</button>
                            : <button className="text-xs bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30 px-3 py-1 rounded-lg transition-colors">Yayınla</button>
                          }
                        </div>
                      </div>
                      {review.comment && (
                        <p className="text-slate-300 text-sm mt-3 leading-relaxed">{review.comment}</p>
                      )}
                      {review.ownerReply && (
                        <div className="mt-3 bg-primary-500/10 border border-primary-500/20 rounded-xl p-3">
                          <p className="text-xs font-semibold text-primary-400 flex items-center gap-1 mb-1">
                            <MessageCircle className="w-3 h-3" /> Salon yanıtı
                          </p>
                          <p className="text-xs text-slate-300">{review.ownerReply}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
