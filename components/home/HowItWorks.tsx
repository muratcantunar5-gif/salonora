import { Search, CalendarCheck, Sparkles, CheckCircle } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Salon Seç",
    description: "Şehir, ilçe veya hizmet tipine göre filtreleyerek ideal salonunuzu bulun. Yorumlar ve puanlar karar vermenizi kolaylaştırır.",
    color: "bg-blue-50 text-blue-600",
  },
  {
    number: "02",
    icon: CalendarCheck,
    title: "Randevu Al",
    description: "Uygun tarih ve saati seçin, tercih ettiğiniz uzmanı belirleyin. Anında onay ve hatırlatma mesajı alın.",
    color: "bg-primary-50 text-primary-600",
  },
  {
    number: "03",
    icon: Sparkles,
    title: "Güzelliğinize Kavuşun",
    description: "Randevu saatinde salona gidin ve kendinizi şımartin. Sonuçtan memnun kalırsanız yorum bırakın.",
    color: "bg-emerald-50 text-emerald-600",
  },
];

export default function HowItWorks() {
  return (
    <section id="nasil-calisir" className="section-padding bg-white">
      <div className="container-app">
        <div className="text-center mb-14">
          <p className="text-primary-600 font-medium text-sm uppercase tracking-wider mb-2">Nasıl Çalışır?</p>
          <h2 className="section-title">3 Adımda Randevu Al</h2>
          <p className="section-subtitle mx-auto">Salonora ile güzellik randevusu almak çok kolay. Dakikalar içinde randevunuzu oluşturun.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connector line */}
          <div className="hidden md:block absolute top-12 left-1/4 right-1/4 h-0.5 bg-gradient-to-r from-primary-200 via-primary-400 to-primary-200" />

          {steps.map((step, i) => (
            <div key={step.number} className="relative text-center group">
              <div className="flex flex-col items-center">
                {/* Step number */}
                <div className="relative mb-6">
                  <div className={`w-20 h-20 rounded-2xl ${step.color} flex items-center justify-center shadow-soft group-hover:shadow-medium transition-all duration-300 group-hover:scale-105`}>
                    <step.icon className="w-9 h-9" />
                  </div>
                  <span className="absolute -top-2 -right-2 w-7 h-7 gradient-gold text-white text-xs font-bold rounded-full flex items-center justify-center shadow-gold">
                    {i + 1}
                  </span>
                </div>

                <h3 className="font-display font-semibold text-xl text-accent mb-3">{step.title}</h3>
                <p className="text-sand-500 text-sm leading-relaxed max-w-xs mx-auto">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-14">
          <div className="inline-flex items-center gap-3 bg-sand-100 rounded-2xl px-6 py-4">
            <CheckCircle className="w-5 h-5 text-emerald-500" />
            <span className="text-sm text-sand-700">Üyelik gerekmeden misafir olarak da randevu alabilirsiniz</span>
          </div>
        </div>
      </div>
    </section>
  );
}
