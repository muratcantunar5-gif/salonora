import Link from "next/link";
import { Scissors, Palette, Sparkles, Star, Crown, Heart } from "lucide-react";

const services = [
  { name: "Saç Kesimi", icon: Scissors, count: "2.400+", color: "bg-rose-50 text-rose-500", href: "/salonlar?hizmet=Sa%C3%A7+Kesimi" },
  { name: "Saç Boyama", icon: Palette, count: "1.800+", color: "bg-violet-50 text-violet-500", href: "/salonlar?hizmet=Sa%C3%A7+Boyama" },
  { name: "Ombre & Röfle", icon: Sparkles, count: "1.200+", color: "bg-amber-50 text-amber-500", href: "/salonlar?hizmet=Ombre" },
  { name: "Fön & Şekillendirme", icon: Star, count: "3.100+", color: "bg-sky-50 text-sky-500", href: "/salonlar?hizmet=F%C3%B6n" },
  { name: "Gelin Saçı", icon: Crown, count: "580+", color: "bg-pink-50 text-pink-500", href: "/salonlar?hizmet=Gelin+Ba%C5%9F%C4%B1" },
  { name: "Keratin Bakım", icon: Heart, count: "950+", color: "bg-emerald-50 text-emerald-500", href: "/salonlar?hizmet=Keratin+Bak%C4%B1m" },
];

export default function PopularServices() {
  return (
    <section className="section-padding bg-sand-50">
      <div className="container-app">
        <div className="text-center mb-12">
          <p className="text-primary-600 font-medium text-sm uppercase tracking-wider mb-2">Popüler Hizmetler</p>
          <h2 className="section-title">Ne Arıyorsunuz?</h2>
          <p className="section-subtitle mx-auto">En çok tercih edilen güzellik hizmetleri için uygun salonu bulun</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {services.map((service) => (
            <Link
              key={service.name}
              href={service.href}
              className="card-hover p-5 flex flex-col items-center text-center gap-3 group"
            >
              <div className={`w-14 h-14 rounded-2xl ${service.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                <service.icon className="w-7 h-7" />
              </div>
              <div>
                <p className="font-medium text-sm text-accent">{service.name}</p>
                <p className="text-xs text-sand-400 mt-0.5">{service.count} randevu</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
