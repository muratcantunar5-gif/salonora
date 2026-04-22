import { Clock, Shield, Star, Smartphone, BarChart, Users, Globe, HeartHandshake } from "lucide-react";

const customerBenefits = [
  { icon: Clock, title: "7/24 Randevu", desc: "Günün her saati online randevu alın, bekleme yok" },
  { icon: Shield, title: "Doğrulanmış Salonlar", desc: "Kalite kontrolünden geçmiş güvenilir salonlar" },
  { icon: Star, title: "Gerçek Yorumlar", desc: "Randevu almış kişilerin samimi değerlendirmeleri" },
  { icon: Smartphone, title: "Kolay İptal", desc: "İstediğiniz zaman randevunuzu iptal edebilirsiniz" },
];

const salonBenefits = [
  { icon: Globe, title: "Online Görünürlük", desc: "Platformda yer alarak yeni müşterilere ulaşın" },
  { icon: BarChart, title: "Doluluk Takibi", desc: "Randevu ve gelir analizlerinizi gerçek zamanlı görün" },
  { icon: Users, title: "Müşteri Yönetimi", desc: "Tüm randevu ve müşteri bilgilerini tek yerden yönetin" },
  { icon: HeartHandshake, title: "Destek Ekibi", desc: "Uzman destek ekibimiz her zaman yanınızda" },
];

export default function BenefitsSection() {
  return (
    <section className="section-padding bg-sand-50">
      <div className="container-app">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
          {/* For customers */}
          <div>
            <div className="inline-flex items-center gap-2 bg-primary-100 text-primary-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5">
              Müşteriler İçin
            </div>
            <h2 className="font-display font-semibold text-2xl md:text-3xl text-accent mb-8">
              Güzellik Randevunuz Hiç Bu Kadar<br />
              <span className="text-gradient-gold">Kolay Olmamıştı</span>
            </h2>
            <div className="space-y-5">
              {customerBenefits.map((b) => (
                <div key={b.title} className="flex gap-4">
                  <div className="w-11 h-11 rounded-xl bg-primary-100 text-primary-600 flex items-center justify-center flex-shrink-0">
                    <b.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-accent text-sm">{b.title}</h3>
                    <p className="text-sand-500 text-sm mt-0.5 leading-relaxed">{b.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* For salons */}
          <div>
            <div className="inline-flex items-center gap-2 bg-accent text-white text-xs font-semibold px-3 py-1.5 rounded-full mb-5">
              Salon Sahipleri İçin
            </div>
            <h2 className="font-display font-semibold text-2xl md:text-3xl text-accent mb-8">
              İşinizi Büyütün,<br />
              <span className="text-gradient-gold">Yönetimi Bize Bırakın</span>
            </h2>
            <div className="space-y-5">
              {salonBenefits.map((b) => (
                <div key={b.title} className="flex gap-4">
                  <div className="w-11 h-11 rounded-xl bg-accent text-primary-400 flex items-center justify-center flex-shrink-0">
                    <b.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-accent text-sm">{b.title}</h3>
                    <p className="text-sand-500 text-sm mt-0.5 leading-relaxed">{b.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
