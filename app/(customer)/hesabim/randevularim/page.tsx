"use client";

import { useState } from "react";
import Link from "next/link";
import { Star, RotateCcw, XCircle, Clock, CheckCircle } from "lucide-react";
import { formatCurrency, getStatusColor, getStatusLabel } from "@/lib/utils";

const ALL_APPOINTMENTS = [
  { id: "1", salon: "Elvan Güzellik Salonu", salonSlug: "elvan-guzellik-salonu-istanbul", service: "Saç Kesimi + Fön", date: "22 Ocak 2025", time: "14:00", price: 400, status: "CONFIRMED", canCancel: true },
  { id: "2", salon: "Lux Hair Salon", salonSlug: "lux-hair-salon-istanbul-kadikoy", service: "Ombre", date: "30 Ocak 2025", time: "11:00", price: 950, status: "PENDING", canCancel: true },
  { id: "3", salon: "Elvan Güzellik Salonu", salonSlug: "elvan-guzellik-salonu-istanbul", service: "Fön", date: "10 Ocak 2025", time: "10:00", price: 150, status: "COMPLETED", canReview: true },
  { id: "4", salon: "Milano Kuaför", salonSlug: "milano-kuafor-nisantasi", service: "Balayage", date: "15 Aralık 2024", time: "13:00", price: 900, status: "COMPLETED", canReview: false },
  { id: "5", salon: "Anka Kuaför & Güzellik", salonSlug: "anka-kuafor-ankara", service: "Saç Boyama", date: "5 Kasım 2024", time: "15:00", price: 380, status: "CANCELLED" },
];

export default function RandevularimPage() {
  const [tab, setTab] = useState<"upcoming" | "past">("upcoming");
  const [reviewModal, setReviewModal] = useState<string | null>(null);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [submitted, setSubmitted] = useState<Set<string>>(new Set());

  const upcoming = ALL_APPOINTMENTS.filter(a => ["PENDING", "CONFIRMED"].includes(a.status));
  const past = ALL_APPOINTMENTS.filter(a => !["PENDING", "CONFIRMED"].includes(a.status));
  const shown = tab === "upcoming" ? upcoming : past;

  return (
    <div className="space-y-6">
      <h1 className="font-display font-bold text-2xl text-accent">Randevularım</h1>

      <div className="flex gap-1 bg-sand-100 p-1 rounded-xl w-fit">
        {[{ key: "upcoming", label: `Yaklaşan (${upcoming.length})` }, { key: "past", label: `Geçmiş (${past.length})` }].map((t) => (
          <button key={t.key} onClick={() => setTab(t.key as "upcoming" | "past")}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${tab === t.key ? "bg-white text-accent shadow-soft" : "text-sand-500 hover:text-accent"}`}>
            {t.label}
          </button>
        ))}
      </div>

      {shown.length === 0 ? (
        <div className="card p-12 text-center">
          <Clock className="w-12 h-12 text-sand-200 mx-auto mb-4" />
          <p className="text-sand-400">{tab === "upcoming" ? "Yaklaşan randevunuz yok" : "Geçmiş randevu yok"}</p>
          {tab === "upcoming" && <Link href="/salonlar" className="btn-primary btn-sm mt-4 inline-flex">Randevu Al</Link>}
        </div>
      ) : (
        <div className="space-y-3">
          {shown.map((appt) => (
            <div key={appt.id} className="card p-5">
              <div className="flex items-start gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <h3 className="font-semibold text-accent">{appt.salon}</h3>
                    <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${getStatusColor(appt.status)}`}>
                      {getStatusLabel(appt.status)}
                    </span>
                  </div>
                  <p className="text-sm text-sand-600 mt-1">{appt.service}</p>
                  <div className="flex items-center gap-4 mt-2">
                    <span className="text-xs text-sand-400">{appt.date}, {appt.time}</span>
                    <span className="text-xs font-semibold text-accent">{formatCurrency(appt.price)}</span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2 mt-4 pt-3 border-t border-sand-100 flex-wrap">
                <Link href={`/salon/${appt.salonSlug}`} className="btn-secondary btn-sm">Salonu Gör</Link>
                {appt.canCancel && (
                  <button className="btn-secondary btn-sm text-red-500 hover:bg-red-50 hover:border-red-200">
                    <XCircle className="w-4 h-4" /> İptal Et
                  </button>
                )}
                {appt.status === "COMPLETED" && (
                  <Link href={`/salon/${appt.salonSlug}/randevu`} className="btn-secondary btn-sm">
                    <RotateCcw className="w-4 h-4" /> Tekrar Randevu Al
                  </Link>
                )}
                {appt.canReview && !submitted.has(appt.id) && (
                  <button onClick={() => setReviewModal(appt.id)} className="btn-primary btn-sm">
                    <Star className="w-4 h-4" /> Yorum Yaz
                  </button>
                )}
                {submitted.has(appt.id) && (
                  <span className="flex items-center gap-1 text-xs text-emerald-600 font-medium">
                    <CheckCircle className="w-3.5 h-3.5" /> Yorum gönderildi
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Review Modal */}
      {reviewModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <div className="card p-6 w-full max-w-md">
            <h3 className="font-display font-semibold text-lg text-accent mb-4">Yorum Yaz</h3>
            <div className="flex items-center gap-2 mb-4">
              {[1,2,3,4,5].map((s) => (
                <button key={s} onClick={() => setRating(s)}>
                  <Star className={`w-7 h-7 ${s <= rating ? "text-amber-400 fill-amber-400" : "text-sand-200"}`} />
                </button>
              ))}
              <span className="text-sm text-sand-500 ml-2">{rating}/5</span>
            </div>
            <textarea className="input resize-none" rows={4} placeholder="Deneyiminizi paylaşın..."
              value={comment} onChange={(e) => setComment(e.target.value)} />
            <div className="flex gap-3 mt-4">
              <button className="btn-primary flex-1" onClick={() => { setSubmitted(s => new Set([...s, reviewModal])); setReviewModal(null); setComment(""); setRating(5); }}>
                Gönder
              </button>
              <button className="btn-secondary flex-1" onClick={() => setReviewModal(null)}>İptal</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
