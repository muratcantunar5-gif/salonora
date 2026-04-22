import { APP_CONFIG } from "@/config/app";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Hakkımızda" };

export default function HakkimizdaPage() {
  return (
    <div className="section-padding">
      <div className="container-app max-w-3xl mx-auto">
        <h1 className="font-display font-bold text-4xl text-accent mb-6">Hakkımızda</h1>
        <div className="prose prose-sand max-w-none space-y-6 text-sand-600">
          <p className="text-lg leading-relaxed">
            {APP_CONFIG.name}, Türkiye&apos;nin dört bir yanındaki kuaför ve güzellik salonlarını müşterileriyle buluşturan
            yenilikçi bir randevu platformudur. Misyonumuz, hem müşterilerin hem de salon sahiplerinin hayatını kolaylaştırmak.
          </p>
          <h2 className="font-display font-semibold text-2xl text-accent mt-8">Nasıl Çalışırız?</h2>
          <p>
            Salonlarla doğrudan anlaşmalar yaparak onları platformumuza ekliyoruz. Her salon,
            kalite standartlarımızı karşıladıktan sonra yayına alınıyor. Müşterilerimiz ise bu
            doğrulanmış salonlar arasından kolayca seçim yapabilir.
          </p>
          <h2 className="font-display font-semibold text-2xl text-accent mt-8">Değerlerimiz</h2>
          <ul className="space-y-2">
            <li><strong>Güven:</strong> Her salon titizlikle seçilir ve doğrulanır.</li>
            <li><strong>Kolaylık:</strong> 7/24 online randevu, bekleme yok.</li>
            <li><strong>Şeffaflık:</strong> Gerçek müşteri yorumları, gizli ücret yok.</li>
            <li><strong>Destek:</strong> Ekibimiz her zaman yanınızda.</li>
          </ul>
          <div className="bg-primary-50 border border-primary-200 rounded-2xl p-6 mt-8">
            <p className="font-semibold text-accent">İletişim</p>
            <p className="text-sm mt-1">{APP_CONFIG.contactEmail} · {APP_CONFIG.contactPhone}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
