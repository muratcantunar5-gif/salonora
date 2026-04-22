"use client";

import { useState, use } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, LogIn, AlertCircle, Scissors } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { MOCK_SALONS } from "@/data/mock";
import { APP_CONFIG } from "@/config/app";
import Link from "next/link";

interface Props {
  params: Promise<{ slug: string }>;
}

export default function SalonGirisPage({ params }: Props) {
  const { slug } = use(params);
  const router = useRouter();
  const { login } = useAuth();

  const salon = MOCK_SALONS.find(s => s.slug === slug);

  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [email, setEmail] = useState(`panel@${slug}`);
  const [password, setPassword] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const result = await login(email, password);

    if (result.success) {
      router.push(`/salon/${slug}/panel`);
    } else {
      setError("E-posta veya şifre hatalı.");
      setLoading(false);
    }
  };

  if (!salon) {
    return (
      <div className="min-h-screen bg-sand-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-sand-500">Salon bulunamadı.</p>
          <Link href="/" className="btn-primary mt-4 inline-flex">Ana Sayfaya Dön</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-accent flex flex-col">
      {/* Top bar */}
      <div className="border-b border-white/10 px-6 py-4">
        <Link href="/" className="flex items-center gap-2 w-fit">
          <div className="w-7 h-7 gradient-gold rounded-lg flex items-center justify-center">
            <span className="text-white font-display font-bold text-xs">S</span>
          </div>
          <span className="font-display font-semibold text-white text-lg">{APP_CONFIG.logoText}</span>
        </Link>
      </div>

      <div className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          {/* Salon card */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-5 mb-6 flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl overflow-hidden flex-shrink-0 bg-white/10">
              {salon.coverImage
                ? <img src={salon.coverImage} alt={salon.name} className="w-full h-full object-cover" />
                : <div className="w-full h-full flex items-center justify-center"><Scissors className="w-6 h-6 text-primary-400" /></div>
              }
            </div>
            <div>
              <p className="font-display font-semibold text-white">{salon.name}</p>
              <p className="text-sand-400 text-sm">{salon.district}, {salon.city}</p>
              <p className="text-primary-400 text-xs mt-0.5">Salon Yönetim Paneli</p>
            </div>
          </div>

          {/* Login form */}
          <div className="bg-white rounded-2xl shadow-strong p-7">
            <h1 className="font-display font-semibold text-xl text-accent mb-1">Panel Girişi</h1>
            <p className="text-sand-500 text-sm mb-5">Randevularınızı yönetmek için giriş yapın</p>

            {error && (
              <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl p-3 mb-4">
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
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder={`panel@${slug}`}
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
                    onChange={e => setPassword(e.target.value)}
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
              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full justify-center py-3.5"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                    Giriş yapılıyor...
                  </span>
                ) : (
                  <><LogIn className="w-4 h-4" /> Panele Giriş Yap</>
                )}
              </button>
            </form>

            {/* Demo hint */}
            <div className="mt-4 p-3 bg-sand-50 rounded-xl">
              <p className="text-xs text-sand-500 font-medium mb-1">Demo şifre:</p>
              <div className="flex items-center justify-between">
                <p className="text-xs font-mono text-accent">Salon123!</p>
                <button
                  type="button"
                  onClick={() => setPassword("Salon123!")}
                  className="text-xs text-primary-600 hover:text-primary-700 font-medium"
                >
                  Otomatik doldur
                </button>
              </div>
            </div>
          </div>

          <p className="text-center text-sand-500 text-xs mt-5">
            <Link href={`/salon/${slug}`} className="hover:text-white transition-colors">
              ← Salon sayfasına geri dön
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
