"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ChevronLeft, ChevronRight, Check, Clock, User, Calendar,
  CheckCircle, Scissors, AlertCircle, X
} from "lucide-react";
import { formatCurrency, formatDuration, getAvailableSlots } from "@/lib/utils";
import type { Service, Staff } from "@/types";
import { APP_CONFIG } from "@/config/app";
import { createAppointment, type BookedAppointment } from "@/lib/appointment-store";


type Step = 1 | 2 | 3 | 4 | 5 | 6;

interface SalonProp {
  id: string;
  slug: string;
  name: string;
  city: string;
  district: string;
  staff?: Staff[];
  serviceCategories: { id: string; name: string; services: Service[] }[];
}

interface BookingData {
  services: Service[];
  staffId: string | null;
  date: Date | null;
  timeSlot: string | null;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  notes: string;
}

const STEPS = [
  { n: 1, label: "Hizmetler" },
  { n: 2, label: "Uzman" },
  { n: 3, label: "Tarih" },
  { n: 4, label: "Saat" },
  { n: 5, label: "Bilgiler" },
];

export default function BookingFlow({ salon }: { salon: SalonProp }) {
  
  const [step, setStep] = useState<Step>(1);
  const [data, setData] = useState<BookingData>({
    services: [], staffId: null, date: null, timeSlot: null,
    guestName: "", guestEmail: "", guestPhone: "", notes: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [bookedAppt, setBookedAppt] = useState<BookedAppointment | null>(null);

  const totalDuration = data.services.reduce((s, sv) => s + sv.duration + sv.prepBuffer + sv.cleanupBuffer, 0);
  const totalPrice = data.services.reduce((s, sv) => s + sv.price, 0);
  const staff = salon.staff || [];

  const toggleService = (service: Service) => {
    setData(d => ({
      ...d,
      services: d.services.find(s => s.id === service.id)
        ? d.services.filter(s => s.id !== service.id)
        : [...d.services, service],
    }));
    setErrors({});
  };

  const validate = (): boolean => {
    const e: Record<string, string> = {};
    if (step === 1 && data.services.length === 0) { e.services = "En az bir hizmet seçmelisiniz"; }
    if (step === 5) {
      if (!data.guestName.trim()) e.guestName = "Ad soyad zorunludur";
      if (!data.guestPhone.trim()) e.guestPhone = "Telefon numarası zorunludur";
      else if (!/^[\d\s+\-()]{10,15}$/.test(data.guestPhone)) e.guestPhone = "Geçerli bir telefon numarası girin";
      if (data.guestEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.guestEmail)) e.guestEmail = "Geçerli bir e-posta girin";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => {
    if (!validate()) return;
    if (step === 5) { handleSubmit(); return; }
    setStep(s => (s + 1) as Step);
    setErrors({});
  };

  const back = () => { setStep(s => (s - 1) as Step); setErrors({}); };

  const handleSubmit = async () => {
    setSubmitting(true);
    await new Promise(r => setTimeout(r, 900));

    const staffMember = data.staffId ? staff.find(s => s.id === data.staffId) : null;
    const dateStr = data.date!.toISOString().split("T")[0];

    const appt = createAppointment({
      salonId: salon.id,
      salonSlug: salon.slug,
      salonName: salon.name,
      staffId: data.staffId,
      staffName: staffMember?.name || "İlk Müsait Uzman",
      services: data.services.map(s => ({ id: s.id, name: s.name, price: s.price, duration: s.duration })),
      date: dateStr,
      time: data.timeSlot!,
      totalPrice,
      totalDuration,
      guestName: data.guestName,
      guestPhone: data.guestPhone,
      guestEmail: data.guestEmail,
      notes: data.notes,
    });

    setBookedAppt(appt);
    setSubmitting(false);
    setStep(6);
  };

  if (step === 6 && bookedAppt) {
    return <SuccessScreen appt={bookedAppt} salon={salon} />;
  }

  return (
    <div className="min-h-screen bg-sand-50">
      {/* Header */}
      <div className="bg-white border-b border-sand-200 sticky top-0 z-30">
        <div className="container-app py-4">
          <div className="flex items-center gap-3 mb-4">
            <Link href={`/salon/${salon.slug}`} className="btn-ghost p-2">
              <ChevronLeft className="w-5 h-5" />
            </Link>
            <div>
              <p className="text-xs text-sand-500">Randevu Al</p>
              <h1 className="font-display font-semibold text-base text-accent">{salon.name}</h1>
            </div>
          </div>
          {/* Progress steps */}
          <div className="flex items-center gap-1 overflow-x-auto scrollbar-hide">
            {STEPS.map((s, i) => (
              <div key={s.n} className="flex items-center gap-1 flex-shrink-0">
                <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                  step > s.n ? "bg-emerald-100 text-emerald-700" :
                  step === s.n ? "bg-primary-500 text-white shadow-gold" :
                  "bg-sand-100 text-sand-400"
                }`}>
                  {step > s.n ? <Check className="w-3 h-3" /> : <span>{s.n}</span>}
                  <span className="hidden sm:inline">{s.label}</span>
                </div>
                {i < STEPS.length - 1 && <div className={`w-5 h-0.5 rounded ${step > s.n ? "bg-emerald-300" : "bg-sand-200"}`} />}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="container-app py-8">
        <div className="max-w-2xl mx-auto">

          {/* Step 1: Services */}
          {step === 1 && (
            <div className="card p-6">
              <h2 className="font-display font-semibold text-xl text-accent mb-1">Hizmet Seçin</h2>
              <p className="text-sm text-sand-500 mb-5">Bir veya daha fazla hizmet seçebilirsiniz</p>
              {errors.services && (
                <div className="flex items-center gap-2 text-red-600 text-sm mb-4 p-3 bg-red-50 rounded-xl">
                  <AlertCircle className="w-4 h-4" />{errors.services}
                </div>
              )}
              <div className="space-y-6">
                {salon.serviceCategories.map(cat => (
                  <div key={cat.id}>
                    <h3 className="text-xs font-semibold text-sand-400 uppercase tracking-wider mb-3">{cat.name}</h3>
                    <div className="space-y-2">
                      {cat.services.filter(s => s.isActive).map(service => {
                        const selected = data.services.some(s => s.id === service.id);
                        return (
                          <button key={service.id} onClick={() => toggleService(service)}
                            className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-left ${
                              selected ? "border-primary-500 bg-primary-50" : "border-sand-200 bg-white hover:border-sand-300"
                            }`}>
                            <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all ${
                              selected ? "bg-primary-500 border-primary-500" : "border-sand-300"
                            }`}>
                              {selected && <Check className="w-3.5 h-3.5 text-white" />}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className={`font-medium text-sm ${selected ? "text-primary-700" : "text-accent"}`}>{service.name}</p>
                              {service.description && <p className="text-xs text-sand-400 mt-0.5">{service.description}</p>}
                              <div className="flex items-center gap-1 mt-1">
                                <Clock className="w-3 h-3 text-sand-400" />
                                <span className="text-xs text-sand-400">{formatDuration(service.duration)}</span>
                              </div>
                            </div>
                            <span className={`font-semibold text-sm flex-shrink-0 ${selected ? "text-primary-700" : "text-accent"}`}>
                              {formatCurrency(service.price)}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Staff */}
          {step === 2 && (
            <div className="card p-6">
              <h2 className="font-display font-semibold text-xl text-accent mb-1">Uzman Seçin</h2>
              <p className="text-sm text-sand-500 mb-5">Tercih ettiğiniz uzmanı seçin veya ilk müsaite bırakın</p>
              <div className="space-y-3">
                <button onClick={() => setData(d => ({ ...d, staffId: null }))}
                  className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all ${
                    data.staffId === null ? "border-primary-500 bg-primary-50" : "border-sand-200 bg-white hover:border-sand-300"
                  }`}>
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${data.staffId === null ? "bg-primary-100" : "bg-sand-100"}`}>
                    <Scissors className={`w-6 h-6 ${data.staffId === null ? "text-primary-600" : "text-sand-400"}`} />
                  </div>
                  <div className="text-left flex-1">
                    <p className="font-medium text-sm text-accent">İlk Müsait Uzman</p>
                    <p className="text-xs text-sand-400">Size en uygun uzman atanır</p>
                  </div>
                  {data.staffId === null && <Check className="w-5 h-5 text-primary-500" />}
                </button>
                {staff.filter(s => s.isActive).map(member => (
                  <button key={member.id} onClick={() => setData(d => ({ ...d, staffId: member.id }))}
                    className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all ${
                      data.staffId === member.id ? "border-primary-500 bg-primary-50" : "border-sand-200 bg-white hover:border-sand-300"
                    }`}>
                    {member.photo
                      ? <img src={member.photo} alt={member.name} className="w-12 h-12 rounded-xl object-cover" />
                      : <div className="w-12 h-12 gradient-gold rounded-xl flex items-center justify-center flex-shrink-0"><span className="text-white font-bold">{member.name[0]}</span></div>
                    }
                    <div className="flex-1 text-left">
                      <p className="font-medium text-sm text-accent">{member.name}</p>
                      {member.title && <p className="text-xs text-primary-600">{member.title}</p>}
                    </div>
                    {data.staffId === member.id && <Check className="w-5 h-5 text-primary-500" />}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 3: Date */}
          {step === 3 && (
            <div className="card p-6">
              <h2 className="font-display font-semibold text-xl text-accent mb-1">Tarih Seçin</h2>
              <p className="text-sm text-sand-500 mb-5">Randevu için uygun günü seçin</p>
              <DatePicker selected={data.date} onChange={d => setData(prev => ({ ...prev, date: d, timeSlot: null }))} />
            </div>
          )}

          {/* Step 4: Time */}
          {step === 4 && (
            <div className="card p-6">
              <h2 className="font-display font-semibold text-xl text-accent mb-1">Saat Seçin</h2>
              <p className="text-sm text-sand-500 mb-5">
                {data.date && `${data.date.toLocaleDateString("tr-TR", { weekday: "long", day: "numeric", month: "long" })} için müsait saatler`}
              </p>
              {data.date && (
                <TimeSlotPicker
                  date={data.date} salonId={salon.id} duration={totalDuration || 30}
                  selected={data.timeSlot} onChange={t => setData(d => ({ ...d, timeSlot: t }))}
                />
              )}
            </div>
          )}

          {/* Step 5: Info */}
          {step === 5 && (
            <div className="card p-6">
              <h2 className="font-display font-semibold text-xl text-accent mb-1">İletişim Bilgileri</h2>
              <p className="text-sm text-sand-500 mb-5">Randevu onayı için bilgilerinizi girin</p>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-accent mb-1.5 block">Ad Soyad <span className="text-red-500">*</span></label>
                  <input type="text" className={`input ${errors.guestName ? "border-red-300" : ""}`} placeholder="Adınız Soyadınız"
                    value={data.guestName} onChange={e => setData(d => ({ ...d, guestName: e.target.value }))} />
                  {errors.guestName && <p className="text-red-500 text-xs mt-1">{errors.guestName}</p>}
                </div>
                <div>
                  <label className="text-sm font-medium text-accent mb-1.5 block">Telefon <span className="text-red-500">*</span></label>
                  <input type="tel" className={`input ${errors.guestPhone ? "border-red-300" : ""}`} placeholder="05XX XXX XX XX"
                    value={data.guestPhone} onChange={e => setData(d => ({ ...d, guestPhone: e.target.value }))} />
                  {errors.guestPhone && <p className="text-red-500 text-xs mt-1">{errors.guestPhone}</p>}
                </div>
                <div>
                  <label className="text-sm font-medium text-accent mb-1.5 block">E-posta <span className="text-sand-400 text-xs font-normal">(isteğe bağlı)</span></label>
                  <input type="email" className={`input ${errors.guestEmail ? "border-red-300" : ""}`} placeholder="ornek@email.com"
                    value={data.guestEmail} onChange={e => setData(d => ({ ...d, guestEmail: e.target.value }))} />
                  {errors.guestEmail && <p className="text-red-500 text-xs mt-1">{errors.guestEmail}</p>}
                </div>
                <div>
                  <label className="text-sm font-medium text-accent mb-1.5 block">Notlar <span className="text-sand-400 text-xs font-normal">(isteğe bağlı)</span></label>
                  <textarea className="input resize-none" rows={3} placeholder="Ek isteklerinizi buraya yazabilirsiniz..."
                    value={data.notes} onChange={e => setData(d => ({ ...d, notes: e.target.value }))} />
                </div>
              </div>
            </div>
          )}

          {/* Summary (steps 2-5) */}
          {step > 1 && step < 6 && (
            <div className="card p-5 mt-4 bg-sand-50">
              <h3 className="font-semibold text-sm text-accent mb-3">Seçimleriniz</h3>
              <div className="space-y-2 text-sm">
                {data.services.map(s => (
                  <div key={s.id} className="flex justify-between text-sand-600">
                    <span>{s.name}</span>
                    <span className="font-medium text-accent">{formatCurrency(s.price)}</span>
                  </div>
                ))}
                {data.staffId !== null && (
                  <div className="flex items-center gap-2 text-sand-600 pt-1 border-t border-sand-200">
                    <User className="w-3.5 h-3.5" />
                    <span>{staff.find(s => s.id === data.staffId)?.name}</span>
                  </div>
                )}
                {data.date && (
                  <div className="flex items-center gap-2 text-sand-600">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>
                      {data.date.toLocaleDateString("tr-TR", { day: "numeric", month: "long" })}
                      {data.timeSlot && `, ${data.timeSlot}`}
                    </span>
                  </div>
                )}
                <div className="flex justify-between pt-2 border-t border-sand-300 font-semibold text-accent">
                  <span>Toplam</span>
                  <span>{formatCurrency(totalPrice)} · {formatDuration(totalDuration)}</span>
                </div>
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex gap-3 mt-6">
            {step > 1 && (
              <button onClick={back} className="btn-secondary flex-1">
                <ChevronLeft className="w-4 h-4" /> Geri
              </button>
            )}
            <button
              onClick={next}
              disabled={submitting || (step === 3 && !data.date) || (step === 4 && !data.timeSlot)}
              className="btn-primary flex-1 justify-center"
            >
              {submitting ? (
                <span className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                  Kaydediliyor...
                </span>
              ) : step === 5 ? (
                <><CheckCircle className="w-4 h-4" /> Randevuyu Onayla</>
              ) : (
                <>Devam Et <ChevronRight className="w-4 h-4" /></>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Date Picker ──────────────────────────────────────────────────────────────
function DatePicker({ selected, onChange }: { selected: Date | null; onChange: (d: Date) => void }) {
  const today = new Date();
  const days: Date[] = [];
  for (let i = 0; i < 30; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    days.push(d);
  }
  return (
    <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
      {days.map(day => {
        const isSunday = day.getDay() === 0;
        const isSelected = selected?.toDateString() === day.toDateString();
        const isToday = day.toDateString() === today.toDateString();
        return (
          <button key={day.toISOString()} onClick={() => !isSunday && onChange(day)} disabled={isSunday}
            className={`flex flex-col items-center py-3 rounded-xl text-xs font-medium transition-all border-2 ${
              isSunday ? "opacity-30 cursor-not-allowed border-transparent bg-sand-50" :
              isSelected ? "border-primary-500 bg-primary-500 text-white shadow-gold" :
              isToday ? "border-primary-200 bg-primary-50 text-primary-700" :
              "border-transparent bg-sand-50 hover:border-sand-300 hover:bg-white text-accent"
            }`}>
            <span className={`text-xs mb-1 ${isSelected ? "text-white/80" : "text-sand-400"}`}>
              {day.toLocaleDateString("tr-TR", { weekday: "short" })}
            </span>
            <span className="text-base font-semibold">{day.getDate()}</span>
            <span className={`text-xs mt-0.5 ${isSelected ? "text-white/80" : "text-sand-400"}`}>
              {day.toLocaleDateString("tr-TR", { month: "short" })}
            </span>
          </button>
        );
      })}
    </div>
  );
}

// ── Time Slot Picker ──────────────────────────────────────────────────────────
function TimeSlotPicker({ date, salonId, duration, selected, onChange }: {
  date: Date; salonId: string; duration: number; selected: string | null; onChange: (t: string) => void;
}) {
  const slots = getAvailableSlots(date, salonId, duration);
  if (slots.length === 0) return (
    <div className="text-center py-8">
      <AlertCircle className="w-10 h-10 text-sand-300 mx-auto mb-3" />
      <p className="text-sand-500 text-sm">Bu tarih için müsait saat bulunmuyor.</p>
      <p className="text-sand-400 text-xs mt-1">Farklı bir tarih seçiniz.</p>
    </div>
  );

  const groups = [
    { label: "Sabah", slots: slots.filter(s => parseInt(s) < 12) },
    { label: "Öğleden Sonra", slots: slots.filter(s => parseInt(s) >= 12 && parseInt(s) < 17) },
    { label: "Akşam", slots: slots.filter(s => parseInt(s) >= 17) },
  ];

  return (
    <div className="space-y-4">
      {groups.filter(g => g.slots.length > 0).map(g => (
        <div key={g.label}>
          <p className="text-xs font-semibold text-sand-400 uppercase tracking-wider mb-2">{g.label}</p>
          <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
            {g.slots.map(slot => (
              <button key={slot} onClick={() => onChange(slot)}
                className={`py-2.5 rounded-xl text-sm font-medium border-2 transition-all ${
                  selected === slot
                    ? "border-primary-500 bg-primary-500 text-white shadow-gold"
                    : "border-sand-200 bg-white hover:border-primary-300 hover:bg-primary-50 text-accent"
                }`}>
                {slot}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

// ── Success Screen ────────────────────────────────────────────────────────────
function SuccessScreen({ appt, salon }: { appt: BookedAppointment; salon: SalonProp }) {
  return (
    <div className="min-h-screen bg-sand-50 flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full text-center">
        <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-10 h-10 text-emerald-500" />
        </div>
        <h1 className="font-display font-bold text-2xl text-accent mb-2">Randevunuz Oluşturuldu!</h1>
        <p className="text-sand-500 mb-8">
          {appt.guestPhone} numaranıza onay SMS&apos;i gönderilecektir.
        </p>

        <div className="card p-6 mb-6 text-left space-y-3">
          <div className="flex justify-between items-center pb-3 border-b border-sand-100">
            <span className="text-xs font-semibold text-sand-400 uppercase tracking-wider">Randevu Kodu</span>
            <span className="font-mono font-bold text-primary-600 text-sm">{appt.id.slice(-8).toUpperCase()}</span>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-sand-500">Salon</span>
              <span className="font-medium text-accent">{appt.salonName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sand-500">Uzman</span>
              <span className="font-medium text-accent">{appt.staffName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sand-500">Hizmet</span>
              <span className="font-medium text-accent text-right">{appt.services.map(s => s.name).join(", ")}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sand-500">Tarih & Saat</span>
              <span className="font-medium text-accent">
                {new Date(appt.date).toLocaleDateString("tr-TR", { day: "numeric", month: "long" })}, {appt.time}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-sand-500">Süre</span>
              <span className="font-medium text-accent">{formatDuration(appt.totalDuration)}</span>
            </div>
            <div className="flex justify-between pt-2 border-t border-sand-100">
              <span className="font-semibold text-accent">Toplam Tutar</span>
              <span className="font-bold text-accent text-lg">{formatCurrency(appt.totalPrice)}</span>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <Link href={`/salon/${salon.slug}`} className="btn-secondary w-full justify-center">
            Salona Geri Dön
          </Link>
          <Link href="/hesabim/randevularim" className="btn-primary w-full justify-center">
            Randevularım
          </Link>
        </div>
        <p className="text-xs text-sand-400 mt-6">
          İptal için randevu saatinden en az {APP_CONFIG.cancellationWindowHours} saat önce bildirim yapınız.
        </p>
      </div>
    </div>
  );
}
