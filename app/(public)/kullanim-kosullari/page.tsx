import type { Metadata } from "next";
export const metadata: Metadata = { title: "Kullanım Koşulları" };
export default function Page() {
  return (
    <div className="section-padding"><div className="container-app max-w-3xl mx-auto">
      <h1 className="font-display font-bold text-3xl text-accent mb-6">Kullanım Koşulları</h1>
      <p className="text-sand-500 text-sm mb-8">Son güncelleme: Ocak 2025</p>
      <div className="space-y-6 text-sand-600 leading-relaxed text-sm">
        <p>Salonora platformunu kullanarak aşağıdaki kullanım koşullarını kabul etmiş sayılırsınız.</p>
        <h2 className="font-display font-semibold text-xl text-accent">1. Hizmet Tanımı</h2>
        <p>Salonora, müşteriler ile anlaşmalı kuaför ve güzellik salonlarını buluşturan bir online randevu platformudur.</p>
        <h2 className="font-display font-semibold text-xl text-accent">2. Kullanıcı Yükümlülükleri</h2>
        <p>Gerçek ve doğru bilgi vermek, randevulara zamanında gelmek veya iptal etmek, platformu yasalara aykırı amaçlarla kullanmamak.</p>
        <h2 className="font-display font-semibold text-xl text-accent">3. Randevu İptali</h2>
        <p>Randevuları en az 2 saat öncesinde iptal etmeniz gerekmektedir. Geç iptal veya gelmeme durumunda salon politikaları geçerlidir.</p>
        <h2 className="font-display font-semibold text-xl text-accent">4. Sorumluluk Sınırlaması</h2>
        <p>Salonora, salon hizmetlerinin kalitesinden doğrudan sorumlu değildir. Platform yalnızca randevu aracılığı hizmeti sunar.</p>
      </div>
    </div></div>
  );
}
