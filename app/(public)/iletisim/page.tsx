"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle } from "lucide-react";
import { APP_CONFIG } from "@/config/app";

export default function IletisimPage() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await new Promise(r => setTimeout(r, 800));
    setSent(true);
  };

  return (
    <div className="section-padding">
      <div className="container-app max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="section-title">İletişim</h1>
          <p className="section-subtitle mx-auto">Sorularınız için bize ulaşın, en kısa sürede yanıt verelim.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Contact info */}
          <div className="space-y-6">
            {[
              { icon: Mail, title: "E-posta", value: APP_CONFIG.contactEmail, href: `mailto:${APP_CONFIG.contactEmail}` },
              { icon: Phone, title: "Telefon", value: APP_CONFIG.contactPhone, href: `tel:${APP_CONFIG.contactPhone}` },
              { icon: MapPin, title: "Adres", value: APP_CONFIG.address, href: "#" },
            ].map(({ icon: Icon, title, value, href }) => (
              <a key={title} href={href} className="card p-5 flex gap-4 hover:shadow-medium transition-all group">
                <div className="w-11 h-11 bg-primary-100 text-primary-600 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-primary-500 group-hover:text-white transition-all">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-semibold text-accent text-sm">{title}</p>
                  <p className="text-sand-500 text-sm mt-0.5">{value}</p>
                </div>
              </a>
            ))}
          </div>

          {/* Form */}
          <div className="md:col-span-2 card p-6">
            {sent ? (
              <div className="text-center py-10">
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-emerald-500" />
                </div>
                <h2 className="font-display font-semibold text-xl text-accent mb-2">Mesajınız Alındı!</h2>
                <p className="text-sand-500 text-sm">En kısa sürede size geri döneceğiz.</p>
              </div>
            ) : (
              <>
                <h2 className="font-display font-semibold text-xl text-accent mb-5">Mesaj Gönder</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-accent mb-1.5 block">Ad Soyad</label>
                      <input type="text" required className="input" placeholder="Adınız Soyadınız"
                        value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-accent mb-1.5 block">E-posta</label>
                      <input type="email" required className="input" placeholder="ornek@email.com"
                        value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-accent mb-1.5 block">Konu</label>
                    <input type="text" required className="input" placeholder="Mesajınızın konusu"
                      value={form.subject} onChange={e => setForm(f => ({ ...f, subject: e.target.value }))} />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-accent mb-1.5 block">Mesaj</label>
                    <textarea required className="input resize-none" rows={5} placeholder="Mesajınızı buraya yazın..."
                      value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} />
                  </div>
                  <button type="submit" className="btn-primary w-full justify-center">
                    <Send className="w-4 h-4" /> Gönder
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
