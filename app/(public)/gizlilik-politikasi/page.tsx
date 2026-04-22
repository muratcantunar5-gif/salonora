import type { Metadata } from "next";
import { APP_CONFIG } from "@/config/app";
export const metadata: Metadata = { title: "Gizlilik Politikası" };
export default function Page() {
  return (
    <div className="section-padding"><div className="container-app max-w-3xl mx-auto prose prose-sand">
      <h1 className="font-display font-bold text-3xl text-accent mb-6">Gizlilik Politikası</h1>
      <p className="text-sand-500 text-sm mb-8">Son güncelleme: Ocak 2025</p>
      <div className="space-y-6 text-sand-600 leading-relaxed text-sm">
        <p>{APP_CONFIG.name} olarak kişisel verilerinizin güvenliğine büyük önem veriyoruz. Bu politika, platformumuzu kullanırken toplanan, işlenen ve saklanan verilerinizi nasıl yönettiğimizi açıklamaktadır.</p>
        <h2 className="font-display font-semibold text-xl text-accent">1. Toplanan Veriler</h2>
        <p>Ad, soyad, e-posta adresi, telefon numarası, randevu bilgileri ve konum verileri toplanmaktadır. Bu veriler yalnızca hizmet sunumu amacıyla kullanılır.</p>
        <h2 className="font-display font-semibold text-xl text-accent">2. Verilerin Kullanımı</h2>
        <p>Verileriniz; randevu oluşturma, size özel hizmetler sunma, bildirim gönderme ve yasal yükümlülüklerin yerine getirilmesi amacıyla işlenmektedir.</p>
        <h2 className="font-display font-semibold text-xl text-accent">3. Veri Güvenliği</h2>
        <p>Verileriniz endüstri standartlarında şifreleme yöntemleriyle korunmakta ve yetkisiz erişime karşı güvence altına alınmaktadır.</p>
        <h2 className="font-display font-semibold text-xl text-accent">4. Üçüncü Taraflarla Paylaşım</h2>
        <p>Kişisel verileriniz, onayınız olmadan üçüncü şahıslarla paylaşılmaz. Yasal zorunluluk halleri istisnadır.</p>
        <h2 className="font-display font-semibold text-xl text-accent">5. İletişim</h2>
        <p>Gizlilik politikasıyla ilgili sorularınız için: <a href={`mailto:${APP_CONFIG.contactEmail}`} className="text-primary-600">{APP_CONFIG.contactEmail}</a></p>
      </div>
    </div></div>
  );
}
