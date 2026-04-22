"use client";
import { useState } from "react";
import { Star, MessageCircle, CheckCircle, EyeOff } from "lucide-react";
import { MOCK_REVIEWS } from "@/data/mock";

export default function YorumlarPage() {
  const [replyId, setReplyId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState("");
  const reviews = MOCK_REVIEWS.filter(r => r.salonId === "salon-1");
  const avgRating = reviews.length ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length : 0;

  return (
    <div className="space-y-6">
      <div><h1 className="font-display font-bold text-2xl text-accent">Yorumlar</h1><p className="text-sand-500 text-sm mt-1">Müşteri yorumlarını görüntüleyin ve yanıtlayın</p></div>
      <div className="grid sm:grid-cols-3 gap-4">
        <div className="card p-5 text-center"><div className="text-3xl font-bold text-accent">{avgRating.toFixed(1)}</div><div className="flex justify-center gap-0.5 my-1">{[1,2,3,4,5].map(s => <Star key={s} className={`w-4 h-4 ${s <= Math.round(avgRating) ? "text-amber-400 fill-amber-400" : "text-sand-200"}`} />)}</div><p className="text-xs text-sand-400">{reviews.length} yorum</p></div>
        <div className="card p-5 text-center"><div className="text-3xl font-bold text-emerald-600">{reviews.filter(r => r.rating >= 4).length}</div><p className="text-xs text-sand-400 mt-1">Olumlu Yorum</p></div>
        <div className="card p-5 text-center"><div className="text-3xl font-bold text-amber-500">{reviews.filter(r => !r.ownerReply).length}</div><p className="text-xs text-sand-400 mt-1">Yanıt Bekleyen</p></div>
      </div>
      <div className="space-y-4">
        {reviews.map(review => (
          <div key={review.id} className="card p-5">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 gradient-gold rounded-full flex items-center justify-center flex-shrink-0"><span className="text-white text-xs font-bold">{review.user?.name?.[0] || "M"}</span></div>
              <div className="flex-1">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="font-medium text-accent text-sm">{review.user?.name || "Müşteri"}</span>
                  <span className="text-xs text-sand-400">{new Date(review.createdAt).toLocaleDateString("tr-TR")}</span>
                </div>
                <div className="flex gap-0.5 my-1">{[1,2,3,4,5].map(s => <Star key={s} className={`w-3.5 h-3.5 ${s <= review.rating ? "text-amber-400 fill-amber-400" : "text-sand-200"}`} />)}</div>
                {review.comment && <p className="text-sm text-sand-600">{review.comment}</p>}
                {review.ownerReply && <div className="mt-3 bg-primary-50 border border-primary-100 rounded-xl p-3"><div className="flex items-center gap-1 text-xs font-semibold text-primary-700 mb-1"><MessageCircle className="w-3 h-3" /> Salon yanıtı</div><p className="text-xs text-sand-600">{review.ownerReply}</p></div>}
                {!review.ownerReply && (
                  replyId === review.id ? (
                    <div className="mt-3 space-y-2">
                      <textarea className="input resize-none text-sm" rows={3} placeholder="Yanıtınızı yazın..." value={replyText} onChange={e => setReplyText(e.target.value)} />
                      <div className="flex gap-2"><button className="btn-primary btn-sm"><CheckCircle className="w-3.5 h-3.5" /> Yanıtla</button><button onClick={() => setReplyId(null)} className="btn-secondary btn-sm">İptal</button></div>
                    </div>
                  ) : (
                    <button onClick={() => setReplyId(review.id)} className="btn-secondary btn-sm mt-3"><MessageCircle className="w-3.5 h-3.5" /> Yanıtla</button>
                  )
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
