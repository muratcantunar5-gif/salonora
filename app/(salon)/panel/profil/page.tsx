"use client";
import { useState } from "react";
import { Save, Upload } from "lucide-react";
import { MOCK_SALONS } from "@/data/mock";
import { CITIES } from "@/data/mock";

export default function ProfilPage() {
  const salon = MOCK_SALONS[0];
  const [form, setForm] = useState({ name: salon.name, city: salon.city, district: salon.district, address: salon.address, phone: salon.phone, email: salon.email || "", about: salon.about || "", seoTitle: salon.seoTitle || "", seoDescription: salon.seoDescription || "" });
  const [saved, setSaved] = useState(false);
  const cityData = CITIES.find(c => c.name === form.city);

  return (
    <div className="space-y-6">
      <div><h1 className="font-display font-bold text-2xl text-accent">Salon Profili</h1><p className="text-sand-500 text-sm mt-1">Salon bilgilerinizi güncelleyin</p></div>
      <div className="card p-6 space-y-5">
        <h2 className="font-semibold text-accent">Temel Bilgiler</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <div><label className="text-sm font-medium text-accent mb-1.5 block">Salon Adı</label><input type="text" className="input" value={form.name} onChange={e => setForm(f => ({...f, name: e.target.value}))} /></div>
          <div><label className="text-sm font-medium text-accent mb-1.5 block">Telefon</label><input type="tel" className="input" value={form.phone} onChange={e => setForm(f => ({...f, phone: e.target.value}))} /></div>
          <div><label className="text-sm font-medium text-accent mb-1.5 block">E-posta</label><input type="email" className="input" value={form.email} onChange={e => setForm(f => ({...f, email: e.target.value}))} /></div>
          <div><label className="text-sm font-medium text-accent mb-1.5 block">Şehir</label><select className="input" value={form.city} onChange={e => setForm(f => ({...f, city: e.target.value, district: ""}))}>
            {CITIES.map(c => <option key={c.name} value={c.name}>{c.name}</option>)}</select></div>
          <div><label className="text-sm font-medium text-accent mb-1.5 block">İlçe</label><select className="input" value={form.district} onChange={e => setForm(f => ({...f, district: e.target.value}))}>
            <option value="">Seçin</option>{cityData?.districts.map(d => <option key={d} value={d}>{d}</option>)}</select></div>
          <div><label className="text-sm font-medium text-accent mb-1.5 block">Tam Adres</label><input type="text" className="input" value={form.address} onChange={e => setForm(f => ({...f, address: e.target.value}))} /></div>
        </div>
        <div><label className="text-sm font-medium text-accent mb-1.5 block">Salon Hakkında</label><textarea className="input resize-none" rows={4} value={form.about} onChange={e => setForm(f => ({...f, about: e.target.value}))} /></div>
      </div>
      <div className="card p-6 space-y-4">
        <h2 className="font-semibold text-accent">SEO Ayarları</h2>
        <div><label className="text-sm font-medium text-accent mb-1.5 block">SEO Başlığı</label><input type="text" className="input" placeholder="Arama motorları için başlık..." value={form.seoTitle} onChange={e => setForm(f => ({...f, seoTitle: e.target.value}))} /></div>
        <div><label className="text-sm font-medium text-accent mb-1.5 block">SEO Açıklaması</label><textarea className="input resize-none" rows={2} placeholder="Meta açıklaması (150-160 karakter)..." value={form.seoDescription} onChange={e => setForm(f => ({...f, seoDescription: e.target.value}))} /></div>
      </div>
      <div className="card p-6 space-y-4">
        <h2 className="font-semibold text-accent">Fotoğraflar</h2>
        <div className="border-2 border-dashed border-sand-200 rounded-xl p-8 text-center hover:border-primary-300 transition-colors cursor-pointer">
          <Upload className="w-8 h-8 text-sand-300 mx-auto mb-2" />
          <p className="text-sm text-sand-500">Kapak fotoğrafı veya galeri ekleyin</p>
          <p className="text-xs text-sand-400 mt-1">PNG, JPG – max 5MB</p>
        </div>
        {salon.galleryImages.length > 0 && (
          <div className="grid grid-cols-4 gap-2">
            {salon.galleryImages.map((img, i) => <div key={i} className="aspect-square rounded-xl overflow-hidden"><img src={img} alt={`Foto ${i+1}`} className="w-full h-full object-cover" /></div>)}
          </div>
        )}
      </div>
      <button onClick={() => setSaved(true)} className="btn-primary"><Save className="w-4 h-4" /> {saved ? "Kaydedildi ✓" : "Değişiklikleri Kaydet"}</button>
    </div>
  );
}
