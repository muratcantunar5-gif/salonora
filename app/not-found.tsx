import Link from "next/link";
export default function NotFound() {
  return (
    <div className="min-h-screen bg-sand-50 flex items-center justify-center p-4">
      <div className="text-center">
        <div className="font-display text-8xl font-bold text-primary-200 mb-4">404</div>
        <h1 className="font-display font-bold text-2xl text-accent mb-3">Sayfa Bulunamadı</h1>
        <p className="text-sand-500 mb-8">Aradığınız sayfa mevcut değil veya taşınmış olabilir.</p>
        <div className="flex gap-3 justify-center">
          <Link href="/" className="btn-primary">Ana Sayfaya Dön</Link>
          <Link href="/salonlar" className="btn-secondary">Salonları Keşfet</Link>
        </div>
      </div>
    </div>
  );
}
