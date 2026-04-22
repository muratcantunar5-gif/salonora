"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Save, ChevronLeft, MapPin, Phone, Mail, Globe,
  CheckCircle, AlertCircle, Upload, Plus, Trash2,
  Shield, Sparkles, Eye, EyeOff
} from "lucide-react";
import { CITIES } from "@/data/mock";
import type { Salon, SalonStatus } from "@/types";

interface SalonFormData {
  name: string;
  slug: string;
  city: string;
  district: string;
  address: string;
  phone: string;
  email: string;
  website: string;
  about: string;
  status: SalonStatus;
  isVerified: boolean;
  isFeatured: boolean;
  ownerEmail: string;
  seoTitle: string;
  seoDescription: string;
}

interface Props {
  mode: "create" | "edit";
  initial?: Partial<SalonFormData & { id: string; slug: string; coverImage?: string | null; galleryImages?: string[] }>;
}

function slugify(text: string) {
  const map: Record<string, string> = { ç:"c",Ç:"C",ğ:"g",Ğ:"G",ı:"i",İ:"I",ö:"o",Ö:"O",ş:"s",Ş:"S",ü:"u",Ü:"U" };
  return text.replace(/[çÇğĞıİöÖşŞüÜ]/g, c => map[c] || c)
    .toLowerCase().replace(/[^a-z0-9\s-]/g, "").trim()
    .replace(/\s+/g, "-").replace(/-+/g, "-");
}

export default function SalonForm({ mode, initial }: Props) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [form, setForm] = useState<SalonFormData>({
    name: initial?.name || "",
    slug: initial?.slug || "",
    city: initial?.city || "",
    district: initial?.district || "",
    address: initial?.address || "",
    phone: initial?.phone || "",
    email: initial?.email || "",
    website: initial?.website || "",
    about: initial?.about || "",
    status: initial?.status || "DRAFT",
    isVerified: initial?.isVerified ?? false,
    isFeatured: initial?.isFeatured ?? false,
    ownerEmail: initial?.ownerEmail || "",
    seoTitle: initial?.seoTitle || "",
    seoDescription: initial?.seoDescription || "",
  });

  const [activeTab, setActiveTab] = useState<"temel" | "lokasyon" | "gorunum" | "seo" | "yetkiler">("temel");

  const set = (k: keyof SalonFormData, v: string | boolean) => {
    setForm(f => ({ ...f, [k]: v }));
    setErrors(e => { const n = { ...e }; delete n[k]; return n; });
  };

  const handleNameChange = (v: string) => {
    set("name", v);
    if (mode === "create") set("slug", slugify(v));
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Salon adı zorunludur";
    if (!form.slug.trim()) e.slug = "URL adresi zorunludur";
    if (!form.city) e.city = "Şehir seçiniz";
    if (!form.district) e.district = "İlçe seçiniz";
    if (!form.address.trim()) e.address = "Adres zorunludur";
    if (!form.phone.trim()) e.phone = "Telefon zorunludur";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSave = async () => {
    if (!validate()) return;
    setSaving(true);
    await new Promise(r => setTimeout(r, 800));
    setSaving(false);
    setSaved(true);
    setTimeout(() => {
      router.push("/admin/salonlar");
    }, 1200);
  };

  const cityData = CITIES.find(c => c.name === form.city);

  const tabs = [
    { key: "temel", label: "Temel Bilgiler" },
    { key: "lokasyon", label: "Konum" },
    { key: "gorunum", label: "Görünüm & Durum" },
    { key: "seo", label: "SEO" },
    { key: "yetkiler", label: "Yetkiler" },
  ] as const;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/admin/salonlar"
          className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 transition-colors text-slate-400 hover:text-white">
          <ChevronLeft className="w-5 h-5" />
        </Link>
        <div className="flex-1">
          <h1 className="font-display font-bold text-2xl text-white">
            {mode === "create" ? "Yeni Salon Ekle" : `Düzenle: ${initial?.name}`}
          </h1>
          <p className="text-slate-400 text-sm mt-0.5">
            {mode === "create" ? "Platforma yeni salon ekleyin" : "Salon bilgilerini güncelleyin"}
          </p>
        </div>
        <button onClick={handleSave} disabled={saving || saved}
          className="inline-flex items-center gap-2 bg-primary-500 hover:bg-primary-600 text-white font-medium px-5 py-2.5 rounded-xl transition-colors shadow-gold disabled:opacity-60">
          {saving ? (
            <><div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" /> Kaydediliyor...</>
          ) : saved ? (
            <><CheckCircle className="w-4 h-4" /> Kaydedildi!</>
          ) : (
            <><Save className="w-4 h-4" /> Kaydet</>
          )}
        </button>
      </div>

      {/* Validation summary */}
      {Object.keys(errors).length > 0 && (
        <div className="bg-red-500/10 border border-red-500/30 rounded-2xl p-4 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-red-300 font-medium text-sm">Lütfen aşağıdaki alanları doldurun:</p>
            <ul className="mt-1 space-y-0.5">
              {Object.values(errors).map(e => (
                <li key={e} className="text-red-400 text-xs">· {e}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Tab nav */}
      <div className="flex gap-1 bg-slate-800 p-1 rounded-xl overflow-x-auto">
        {tabs.map(t => (
          <button key={t.key} onClick={() => setActiveTab(t.key)}
            className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
              activeTab === t.key
                ? "bg-primary-500 text-white shadow-gold"
                : "text-slate-400 hover:text-white"
            }`}>
            {t.label}
          </button>
        ))}
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

        {/* TEMEL BİLGİLER */}
        {activeTab === "temel" && (
          <div className="space-y-5">
            <h2 className="font-semibold text-white text-lg mb-4">Temel Bilgiler</h2>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="text-sm font-medium text-slate-300 mb-1.5 block">
                  Salon Adı <span className="text-red-400">*</span>
                </label>
                <input type="text" value={form.name} onChange={e => handleNameChange(e.target.value)}
                  placeholder="örn. Elvan Güzellik Salonu"
                  className={`w-full bg-slate-800 border rounded-xl px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:border-primary-500 transition-colors ${errors.name ? "border-red-500" : "border-slate-700"}`} />
                {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
              </div>

              <div className="sm:col-span-2">
                <label className="text-sm font-medium text-slate-300 mb-1.5 block">
                  URL Adresi (Slug) <span className="text-red-400">*</span>
                </label>
                <div className="flex items-center gap-2">
                  <span className="text-slate-500 text-sm flex-shrink-0">/salon/</span>
                  <input type="text" value={form.slug} onChange={e => set("slug", slugify(e.target.value))}
                    placeholder="elvan-guzellik-salonu-istanbul"
                    className={`flex-1 bg-slate-800 border rounded-xl px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:border-primary-500 transition-colors font-mono text-sm ${errors.slug ? "border-red-500" : "border-slate-700"}`} />
                </div>
                {errors.slug && <p className="text-red-400 text-xs mt-1">{errors.slug}</p>}
                {form.slug && <p className="text-slate-500 text-xs mt-1">Erişim: salonora.com/salon/{form.slug}</p>}
              </div>

              <div>
                <label className="text-sm font-medium text-slate-300 mb-1.5 block">
                  Telefon <span className="text-red-400">*</span>
                </label>
                <input type="tel" value={form.phone} onChange={e => set("phone", e.target.value)}
                  placeholder="+90 212 555 00 00"
                  className={`w-full bg-slate-800 border rounded-xl px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:border-primary-500 transition-colors ${errors.phone ? "border-red-500" : "border-slate-700"}`} />
                {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone}</p>}
              </div>

              <div>
                <label className="text-sm font-medium text-slate-300 mb-1.5 block">E-posta</label>
                <input type="email" value={form.email} onChange={e => set("email", e.target.value)}
                  placeholder="info@salon.com"
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:border-primary-500 transition-colors" />
              </div>

              <div>
                <label className="text-sm font-medium text-slate-300 mb-1.5 block">Web Sitesi</label>
                <input type="url" value={form.website} onChange={e => set("website", e.target.value)}
                  placeholder="https://www.salon.com"
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:border-primary-500 transition-colors" />
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-slate-300 mb-1.5 block">Salon Hakkında</label>
              <textarea value={form.about} onChange={e => set("about", e.target.value)}
                rows={5} placeholder="Salon hakkında açıklayıcı bir metin yazın..."
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:border-primary-500 transition-colors resize-none" />
              <p className="text-slate-500 text-xs mt-1">{form.about.length} / 1000 karakter</p>
            </div>
          </div>
        )}

        {/* LOKASYON */}
        {activeTab === "lokasyon" && (
          <div className="space-y-5">
            <h2 className="font-semibold text-white text-lg mb-4">Konum Bilgileri</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-slate-300 mb-1.5 block">
                  Şehir <span className="text-red-400">*</span>
                </label>
                <select value={form.city} onChange={e => { set("city", e.target.value); set("district", ""); }}
                  className={`w-full bg-slate-800 border rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary-500 transition-colors ${errors.city ? "border-red-500" : "border-slate-700"}`}>
                  <option value="">Şehir seçin</option>
                  {CITIES.map(c => <option key={c.name} value={c.name}>{c.name}</option>)}
                </select>
                {errors.city && <p className="text-red-400 text-xs mt-1">{errors.city}</p>}
              </div>

              <div>
                <label className="text-sm font-medium text-slate-300 mb-1.5 block">
                  İlçe <span className="text-red-400">*</span>
                </label>
                <select value={form.district} onChange={e => set("district", e.target.value)}
                  disabled={!form.city}
                  className={`w-full bg-slate-800 border rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary-500 transition-colors disabled:opacity-40 ${errors.district ? "border-red-500" : "border-slate-700"}`}>
                  <option value="">İlçe seçin</option>
                  {cityData?.districts.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
                {errors.district && <p className="text-red-400 text-xs mt-1">{errors.district}</p>}
              </div>

              <div className="sm:col-span-2">
                <label className="text-sm font-medium text-slate-300 mb-1.5 block">
                  Tam Adres <span className="text-red-400">*</span>
                </label>
                <input type="text" value={form.address} onChange={e => set("address", e.target.value)}
                  placeholder="Cadde / Sokak No, Mahalle"
                  className={`w-full bg-slate-800 border rounded-xl px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:border-primary-500 transition-colors ${errors.address ? "border-red-500" : "border-slate-700"}`} />
                {errors.address && <p className="text-red-400 text-xs mt-1">{errors.address}</p>}
              </div>
            </div>

            {form.city && form.district && (
              <div className="bg-slate-800 rounded-xl p-4 flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-white text-sm font-medium">{form.district}, {form.city}</p>
                  {form.address && <p className="text-slate-400 text-xs mt-0.5">{form.address}</p>}
                </div>
              </div>
            )}
          </div>
        )}

        {/* GÖRÜNÜM & DURUM */}
        {activeTab === "gorunum" && (
          <div className="space-y-6">
            <h2 className="font-semibold text-white text-lg mb-4">Görünüm & Durum</h2>

            {/* Status */}
            <div>
              <label className="text-sm font-medium text-slate-300 mb-2 block">Yayın Durumu</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { value: "DRAFT", label: "Taslak", desc: "Gizli", color: "border-slate-600 text-slate-300" },
                  { value: "PENDING_APPROVAL", label: "Onay Bekliyor", desc: "İncelemede", color: "border-amber-600/50 text-amber-300" },
                  { value: "ACTIVE", label: "Yayında", desc: "Herkese açık", color: "border-emerald-600/50 text-emerald-300" },
                  { value: "SUSPENDED", label: "Askıda", desc: "Erişim kapalı", color: "border-red-600/50 text-red-300" },
                ].map(s => (
                  <button key={s.value} onClick={() => set("status", s.value)}
                    className={`flex flex-col items-start p-3 rounded-xl border-2 transition-all text-left ${
                      form.status === s.value
                        ? `${s.color} bg-white/5`
                        : "border-slate-700 text-slate-500 hover:border-slate-600"
                    }`}>
                    <span className="font-medium text-sm">{s.label}</span>
                    <span className="text-xs mt-0.5 opacity-70">{s.desc}</span>
                    {form.status === s.value && <CheckCircle className="w-3.5 h-3.5 mt-1.5" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Toggles */}
            <div className="space-y-3">
              {[
                {
                  key: "isVerified" as const,
                  label: "Doğrulanmış Rozeti",
                  desc: "Salon fiziksel olarak ziyaret edilip doğrulandı",
                  icon: Shield,
                  color: "text-blue-400",
                  activeClass: "bg-blue-500/10 border-blue-500/40",
                },
                {
                  key: "isFeatured" as const,
                  label: "Öne Çıkan",
                  desc: "Ana sayfada ve listelerde öne çıkarılır",
                  icon: Sparkles,
                  color: "text-primary-400",
                  activeClass: "bg-primary-500/10 border-primary-500/40",
                },
              ].map(item => (
                <div key={item.key}
                  onClick={() => set(item.key, !form[item.key])}
                  className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                    form[item.key] ? item.activeClass : "border-slate-700 hover:border-slate-600"
                  }`}>
                  <div className={`w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center flex-shrink-0 ${item.color}`}>
                    <item.icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <p className={`font-medium text-sm ${form[item.key] ? "text-white" : "text-slate-300"}`}>{item.label}</p>
                    <p className="text-slate-500 text-xs mt-0.5">{item.desc}</p>
                  </div>
                  <div className={`w-11 h-6 rounded-full transition-all flex items-center px-0.5 ${form[item.key] ? "bg-primary-500" : "bg-slate-700"}`}>
                    <div className={`w-5 h-5 rounded-full bg-white shadow transition-all ${form[item.key] ? "translate-x-5" : "translate-x-0"}`} />
                  </div>
                </div>
              ))}
            </div>

            {/* Cover image placeholder */}
            <div>
              <label className="text-sm font-medium text-slate-300 mb-2 block">Kapak Fotoğrafı</label>
              {initial?.coverImage ? (
                <div className="relative aspect-video w-full max-w-sm rounded-xl overflow-hidden">
                  <img src={initial.coverImage} alt="Kapak" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                    <button className="bg-white text-accent text-sm font-medium px-4 py-2 rounded-lg">Değiştir</button>
                  </div>
                </div>
              ) : (
                <div className="border-2 border-dashed border-slate-700 rounded-xl p-8 text-center hover:border-primary-500/50 transition-colors cursor-pointer">
                  <Upload className="w-8 h-8 text-slate-500 mx-auto mb-2" />
                  <p className="text-slate-400 text-sm">Fotoğraf yükle</p>
                  <p className="text-slate-600 text-xs mt-1">PNG, JPG — max 5MB</p>
                  <p className="text-slate-600 text-xs mt-1">(Dosya yükleme production&apos;da aktif)</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* SEO */}
        {activeTab === "seo" && (
          <div className="space-y-5">
            <h2 className="font-semibold text-white text-lg mb-4">SEO Ayarları</h2>
            <div>
              <label className="text-sm font-medium text-slate-300 mb-1.5 block">SEO Başlığı</label>
              <input type="text" value={form.seoTitle} onChange={e => set("seoTitle", e.target.value)}
                placeholder={`${form.name || "Salon Adı"} — Online Randevu`}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:border-primary-500 transition-colors" />
              <p className="text-slate-500 text-xs mt-1">{form.seoTitle.length}/60 karakter</p>
            </div>
            <div>
              <label className="text-sm font-medium text-slate-300 mb-1.5 block">Meta Açıklaması</label>
              <textarea value={form.seoDescription} onChange={e => set("seoDescription", e.target.value)}
                rows={3} placeholder="Arama motorlarında görünecek açıklama (150-160 karakter önerilir)..."
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:border-primary-500 transition-colors resize-none" />
              <p className="text-slate-500 text-xs mt-1">{form.seoDescription.length}/160 karakter</p>
            </div>

            {/* Preview */}
            {(form.seoTitle || form.name) && (
              <div className="bg-slate-800 rounded-xl p-4">
                <p className="text-xs text-slate-400 mb-2">Google Önizleme</p>
                <p className="text-blue-400 text-sm font-medium">{form.seoTitle || `${form.name} — Online Randevu`}</p>
                <p className="text-green-600 text-xs mt-0.5">salonora.com/salon/{form.slug}</p>
                <p className="text-slate-300 text-xs mt-1 leading-relaxed">
                  {form.seoDescription || form.about?.slice(0, 155) || "Açıklama belirtilmedi."}
                </p>
              </div>
            )}
          </div>
        )}

        {/* YETKİLER */}
        {activeTab === "yetkiler" && (
          <div className="space-y-5">
            <h2 className="font-semibold text-white text-lg mb-4">Salon Yöneticisi</h2>
            <div className="bg-slate-800 rounded-xl p-4 mb-4">
              <p className="text-slate-300 text-sm leading-relaxed">
                Salon yöneticisine e-posta ile davet gönderin. Davet edilen kişi bu salon için
                randevu, hizmet ve personel yönetimi yapabilir.
              </p>
            </div>
            <div>
              <label className="text-sm font-medium text-slate-300 mb-1.5 block">Yönetici E-postası</label>
              <input type="email" value={form.ownerEmail} onChange={e => set("ownerEmail", e.target.value)}
                placeholder="salon@ornek.com"
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:border-primary-500 transition-colors" />
            </div>

            <div className="bg-primary-500/10 border border-primary-500/20 rounded-xl p-4">
              <p className="text-primary-300 text-sm font-medium mb-1">Panel Giriş Bilgileri</p>
              <p className="text-slate-400 text-xs">
                Panel URL: <span className="text-white font-mono">/salon/{form.slug || "[slug]"}/giris</span>
              </p>
              <p className="text-slate-400 text-xs mt-1">
                Varsayılan şifre: <span className="text-white font-mono">Salon123!</span>
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Bottom save button */}
      <div className="flex items-center justify-between bg-slate-900 border border-slate-800 rounded-2xl p-4">
        <p className="text-slate-400 text-sm">
          {mode === "create" ? "Salon oluşturulduktan sonra hizmet ve personel ekleyebilirsiniz." : "Değişiklikler kaydedildiğinde hemen yayınlanır."}
        </p>
        <button onClick={handleSave} disabled={saving || saved}
          className="inline-flex items-center gap-2 bg-primary-500 hover:bg-primary-600 text-white font-medium px-6 py-2.5 rounded-xl transition-colors shadow-gold disabled:opacity-60">
          {saving ? (
            <><div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" /> Kaydediliyor...</>
          ) : saved ? (
            <><CheckCircle className="w-4 h-4" /> Kaydedildi!</>
          ) : (
            <><Save className="w-4 h-4" /> {mode === "create" ? "Salonu Oluştur" : "Değişiklikleri Kaydet"}</>
          )}
        </button>
      </div>
    </div>
  );
}
