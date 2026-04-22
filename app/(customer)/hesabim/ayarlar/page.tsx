"use client";
import { useState } from "react";
import { Save } from "lucide-react";
export default function AyarlarPage() {
  const [form, setForm] = useState({ name: "Ayşe Tatlı", email: "musteri@salonora.com", phone: "0532 111 22 33", currentPassword: "", newPassword: "", confirmPassword: "" });
  const [saved, setSaved] = useState(false);
  return (
    <div className="space-y-6">
      <h1 className="font-display font-bold text-2xl text-accent">Hesap Ayarları</h1>
      <div className="card p-6 space-y-4">
        <h2 className="font-semibold text-accent">Kişisel Bilgiler</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <div><label className="text-sm font-medium text-accent mb-1.5 block">Ad Soyad</label><input type="text" className="input" value={form.name} onChange={e => setForm(f => ({...f, name: e.target.value}))} /></div>
          <div><label className="text-sm font-medium text-accent mb-1.5 block">E-posta</label><input type="email" className="input" value={form.email} onChange={e => setForm(f => ({...f, email: e.target.value}))} /></div>
          <div><label className="text-sm font-medium text-accent mb-1.5 block">Telefon</label><input type="tel" className="input" value={form.phone} onChange={e => setForm(f => ({...f, phone: e.target.value}))} /></div>
        </div>
        <button onClick={() => setSaved(true)} className="btn-primary btn-sm"><Save className="w-4 h-4" /> {saved ? "Kaydedildi ✓" : "Kaydet"}</button>
      </div>
      <div className="card p-6 space-y-4">
        <h2 className="font-semibold text-accent">Şifre Değiştir</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2"><label className="text-sm font-medium text-accent mb-1.5 block">Mevcut Şifre</label><input type="password" className="input" placeholder="••••••••" /></div>
          <div><label className="text-sm font-medium text-accent mb-1.5 block">Yeni Şifre</label><input type="password" className="input" placeholder="••••••••" /></div>
          <div><label className="text-sm font-medium text-accent mb-1.5 block">Şifre Tekrar</label><input type="password" className="input" placeholder="••••••••" /></div>
        </div>
        <button className="btn-secondary btn-sm">Şifreyi Güncelle</button>
      </div>
    </div>
  );
}
