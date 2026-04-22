"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Eye, EyeOff, LogIn, AlertCircle } from "lucide-react";
import { useAuth } from "@/lib/auth-context";

export default function GirisPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const result = await login(email, password);

    if (result.success) {
      router.push("/");
      router.refresh();
    } else {
      setError(result.error || "Giriş başarısız.");
    }
    setLoading(false);
  };

  const fillDemo = (e: string, p: string) => {
    setEmail(e);
    setPassword(p);
  };

  return (
    <div className="card p-8">
      <h1 className="font-display font-semibold text-2xl text-accent mb-1">Giriş Yap</h1>
      <p className="text-sand-500 text-sm mb-6">Hesabınıza giriş yapın</p>

      {error && (
        <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl p-3 mb-5">
          <AlertCircle className="w-4 h-4 flex-shrink-0" /> {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="text-sm font-medium text-accent mb-1.5 block">E-posta</label>
          <input
            type="email"
            required
            className="input"
            placeholder="ornek@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div>
          <label className="text-sm font-medium text-accent mb-1.5 block">Şifre</label>
          <div className="relative">
            <input
              type={showPass ? "text" : "password"}
              required
              className="input pr-11"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              type="button"
              onClick={() => setShowPass(!showPass)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-sand-400 hover:text-accent"
            >
              {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>
        <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-3.5">
          {loading ? (
            <span className="flex items-center gap-2">
              <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
              Giriş yapılıyor...
            </span>
          ) : (
            <><LogIn className="w-4 h-4" /> Giriş Yap</>
          )}
        </button>
      </form>

      <div className="mt-6 pt-6 border-t border-sand-100">
        <p className="text-sand-500 text-sm text-center">
          Hesabınız yok mu?{" "}
          <Link href="/kayit" className="text-primary-600 font-medium hover:text-primary-700">
            Üye Ol
          </Link>
        </p>
      </div>

      {/* Demo credentials — click to fill */}
      <div className="mt-4 p-4 bg-sand-50 rounded-xl">
        <p className="text-xs font-semibold text-sand-500 mb-2">Demo Hesaplar (tıkla → otomatik doldur):</p>
        <div className="space-y-2">
          {[
            { label: "Admin", email: "admin@salonora.com", pass: "Admin123!" },
            { label: "Salon Sahibi", email: "salon@salonora.com", pass: "Salon123!" },
            { label: "Müşteri", email: "musteri@salonora.com", pass: "Musteri123!" },
          ].map((d) => (
            <button
              key={d.email}
              type="button"
              onClick={() => fillDemo(d.email, d.pass)}
              className="w-full text-left px-3 py-2 rounded-lg hover:bg-sand-200 transition-colors"
            >
              <span className="text-xs font-semibold text-accent">{d.label}:</span>
              <span className="text-xs text-sand-500 ml-1">{d.email}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
