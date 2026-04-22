import type { Metadata } from "next";
export const metadata: Metadata = { title: "KVKK Aydınlatma Metni" };
export default function Page() {
  return (
    <div className="section-padding"><div className="container-app max-w-3xl mx-auto">
      <h1 className="font-display font-bold text-3xl text-accent mb-6">KVKK Aydınlatma Metni</h1>
      <p className="text-sand-500 text-sm mb-8">6698 Sayılı Kişisel Verilerin Korunması Kanunu kapsamında hazırlanmıştır.</p>
      <div className="space-y-6 text-sand-600 leading-relaxed text-sm">
        <h2 className="font-display font-semibold text-xl text-accent">Veri Sorumlusu</h2>
        <p>Salonora Teknoloji A.Ş. olarak veri sorumlusu sıfatıyla kişisel verilerinizi işlemekteyiz.</p>
        <h2 className="font-display font-semibold text-xl text-accent">Kişisel Verilerin İşlenme Amaçları</h2>
        <ul className="list-disc pl-5 space-y-1"><li>Randevu hizmetinin sağlanması</li><li>Müşteri ilişkilerinin yönetimi</li><li>Yasal yükümlülüklerin yerine getirilmesi</li><li>Hizmet kalitesinin artırılması</li></ul>
        <h2 className="font-display font-semibold text-xl text-accent">Haklarınız</h2>
        <p>KVKK m.11 kapsamında kişisel verilerinize erişim, düzeltme, silme ve işleme itiraz haklarına sahipsiniz. Talepleriniz için destek@salonora.com adresine başvurabilirsiniz.</p>
      </div>
    </div></div>
  );
}
