"use client";
import { useState } from "react";
import { Save } from "lucide-react";

const DAYS = ["Pazar","Pazartesi","Salı","Çarşamba","Perşembe","Cuma","Cumartesi"];
const DEFAULT_HOURS = [0,1,2,3,4,5,6].map(d => ({
  dayOfWeek: d, isOpen: d !== 0, openTime: d === 6 ? "10:00" : "09:00", closeTime: d === 6 ? "18:00" : "20:00"
}));

export default function CalismaPage() {
  const [hours, setHours] = useState(DEFAULT_HOURS);
  const [saved, setSaved] = useState(false);
  const update = (day: number, field: string, value: string | boolean) => {
    setHours(h => h.map(d => d.dayOfWeek === day ? { ...d, [field]: value } : d));
    setSaved(false);
  };
  return (
    <div className="space-y-6">
      <div><h1 className="font-display font-bold text-2xl text-accent">Çalışma Saatleri</h1><p className="text-sand-500 text-sm mt-1">Her gün için çalışma saatlerinizi ayarlayın</p></div>
      <div className="card overflow-hidden">
        <div className="divide-y divide-sand-100">
          {hours.map(h => (
            <div key={h.dayOfWeek} className="flex flex-wrap items-center gap-4 px-5 py-4">
              <div className="w-28 flex-shrink-0"><span className="font-medium text-accent text-sm">{DAYS[h.dayOfWeek]}</span></div>
              <div className="flex items-center gap-2 cursor-pointer" onClick={() => update(h.dayOfWeek, "isOpen", !h.isOpen)}>
                <div className={`relative w-10 h-5 rounded-full transition-colors ${h.isOpen ? "bg-primary-500" : "bg-sand-200"}`}>
                  <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-all ${h.isOpen ? "left-5" : "left-0.5"}`} />
                </div>
                <span className="text-sm text-sand-600 select-none">{h.isOpen ? "Açık" : "Kapalı"}</span>
              </div>
              {h.isOpen && (
                <div className="flex items-center gap-2 ml-auto">
                  <input type="time" value={h.openTime} onChange={e => update(h.dayOfWeek, "openTime", e.target.value)} className="input py-2 w-32 text-sm" />
                  <span className="text-sand-400">–</span>
                  <input type="time" value={h.closeTime} onChange={e => update(h.dayOfWeek, "closeTime", e.target.value)} className="input py-2 w-32 text-sm" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      <button onClick={() => setSaved(true)} className="btn-primary">
        <Save className="w-4 h-4" /> {saved ? "Kaydedildi ✓" : "Kaydet"}
      </button>
    </div>
  );
}
