"use client";

import { useState } from "react";
import Link from "next/link";
import { Eye, EyeOff, UserPlus, AlertCircle, CheckCircle } from "lucide-react";

export default function KayitPage() {
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "" });

  const update = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.password.length < 8) { setError("Şifre en az 8 karakter olmalıdır."); return; }
    setLoading(true);
    setError("");
    await new Promise(r => setTimeout(r, 800));
    setLoading(false);
    setSuccess(true);
  };

  if (success) return (
    <div className="card p-8 text-center">
      <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
        <CheckCircle className="w-8 h-8 text-emerald-500" />
      </div>
      <h2 className="font-display font-semibold text-xl text-accent mb-2">Kayıt Başarılı!</h2>
      <p className="text-sand-500 text-sm mb-6">Hesabınız oluşturuldu. Giriş yapabilirsiniz.</p>
      <Link href="/giris" className="btn-primary justify-center w-full">Giriş Yap</Link>
    </div>
  );

  return (
    <div className="card p-8">
      <h1 className="font-display font-semibold text-2xl text-accent mb-1">Üye Ol</h1>
      <p className="text-sand-500 text-sm mb-6">Yeni bir hesap oluşturun</p>

      {error && (
        <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl p-3 mb-5">
          <AlertCircle className="w-4 h-4 flex-shrink-0" /> {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="text-sm font-medium text-accent mb-1.5 block">Ad Soyad</label>
          <input type="text" required className="input" placeholder="Adınız Soyadınız"
            value={form.name} onChange={(e) => update("name", e.target.value)} />
        </div>
        <div>
          <label className="text-sm font-medium text-accent mb-1.5 block">E-posta</label>
          <input type="email" required className="input" placeholder="ornek@email.com"
            value={form.email} onChange={(e) => update("email", e.target.value)} />
        </div>
        <div>
          <label className="text-sm font-medium text-accent mb-1.5 block">Telefon</label>
          <input type="tel" className="input" placeholder="05XX XXX XX XX"
            value={form.phone} onChange={(e) => update("phone", e.target.value)} />
        </div>
        <div>
          <label className="text-sm font-medium text-accent mb-1.5 block">Şifre</label>
          <div className="relative">
            <input type={showPass ? "text" : "password"} required className="input pr-11" placeholder="En az 8 karakter"
              value={form.password} onChange={(e) => update("password", e.target.value)} />
            <button type="button" onClick={() => setShowPass(!showPass)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-sand-400 hover:text-accent">
              {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>
        <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-3.5">
          {loading ? <span className="flex items-center gap-2"><div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />Kaydediliyor...</span>
            : <><UserPlus className="w-4 h-4" /> Üye Ol</>}
        </button>
      </form>

      <div className="mt-6 pt-6 border-t border-sand-100">
        <p className="text-sand-500 text-sm text-center">
          Zaten hesabınız var mı?{" "}
          <Link href="/giris" className="text-primary-600 font-medium hover:text-primary-700">Giriş Yap</Link>
        </p>
      </div>
    </div>
  );
}
