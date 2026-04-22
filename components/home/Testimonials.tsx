import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Selin Aydın",
    location: "İstanbul, Beşiktaş",
    avatar: "SA",
    rating: 5,
    text: "Salonora sayesinde mahallemdeki en iyi kuaförü keşfettim. Artık her ay randevumu dakikalar içinde alıyorum. Harika bir platform!",
    service: "Ombre",
  },
  {
    name: "Meryem Güler",
    location: "Ankara, Çankaya",
    avatar: "MG",
    rating: 5,
    text: "Gelin saçı için salon aramak çok zordu. Salonora'da filtreleyerek kolayca buldum ve hayalimde ki saça kavuştum. Teşekkürler!",
    service: "Gelin Başı",
  },
  {
    name: "Deniz Kılıç",
    location: "İzmir, Konak",
    avatar: "DK",
    rating: 5,
    text: "İlk defa gideceğim salonlar için yorumlar çok yardımcı oluyor. Artık hiç hayal kırıklığı yaşamıyorum. Kesinlikle öneririm.",
    service: "Saç Kesimi",
  },
];

export default function Testimonials() {
  return (
    <section className="section-padding bg-white">
      <div className="container-app">
        <div className="text-center mb-12">
          <p className="text-primary-600 font-medium text-sm uppercase tracking-wider mb-2">Müşteri Yorumları</p>
          <h2 className="section-title">Müşterilerimiz Ne Diyor?</h2>
          <p className="section-subtitle mx-auto">Gerçek müşteri deneyimleri</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div key={t.name} className="card p-6 relative">
              <Quote className="w-8 h-8 text-primary-200 absolute top-4 right-4" />
              <div className="flex items-center gap-3 mb-4">
                <div className="w-11 h-11 gradient-gold rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                  {t.avatar}
                </div>
                <div>
                  <p className="font-semibold text-accent text-sm">{t.name}</p>
                  <p className="text-xs text-sand-400">{t.location}</p>
                </div>
              </div>
              <div className="flex items-center gap-0.5 mb-3">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 text-amber-400 fill-amber-400" />
                ))}
              </div>
              <p className="text-sand-600 text-sm leading-relaxed">&ldquo;{t.text}&rdquo;</p>
              <div className="mt-4 pt-3 border-t border-sand-100">
                <span className="badge-gold text-xs">{t.service}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
