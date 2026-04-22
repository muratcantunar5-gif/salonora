"use client";
import { Star, CheckCircle, EyeOff } from "lucide-react";
import { MOCK_REVIEWS } from "@/data/mock";
export default function AdminYorumlarPage() {
  const allReviews = MOCK_REVIEWS;
  return (
    <div className="space-y-6">
      <div><h1 className="font-display font-bold text-2xl text-white">Yorumlar</h1><p className="text-slate-400 text-sm mt-1">Platform genelindeki tüm yorumlar</p></div>
      <div className="space-y-3">
        {allReviews.map(r => (
          <div key={r.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className="font-medium text-white text-sm">{r.user?.name || "Müşteri"}</span>
                  <div className="flex gap-0.5">{[1,2,3,4,5].map(s => <Star key={s} className={`w-3.5 h-3.5 ${s <= r.rating ? "text-amber-400 fill-amber-400" : "text-slate-600"}`} />)}</div>
                  <span className="text-xs text-slate-500">{new Date(r.createdAt).toLocaleDateString("tr-TR")}</span>
                </div>
                {r.comment && <p className="text-sm text-slate-300">{r.comment}</p>}
                <div className="flex items-center gap-2 mt-2">
                  <span className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${r.isPublished ? "bg-emerald-400/10 text-emerald-400" : "bg-red-400/10 text-red-400"}`}>
                    {r.isPublished ? "Yayında" : "Gizli"}
                  </span>
                </div>
              </div>
              <div className="flex gap-2 flex-shrink-0">
                {r.isPublished ? (
                  <button className="inline-flex items-center gap-1.5 text-xs bg-slate-700 text-slate-300 hover:bg-slate-600 px-3 py-1.5 rounded-lg transition-colors"><EyeOff className="w-3.5 h-3.5" /> Gizle</button>
                ) : (
                  <button className="inline-flex items-center gap-1.5 text-xs bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30 px-3 py-1.5 rounded-lg transition-colors"><CheckCircle className="w-3.5 h-3.5" /> Yayınla</button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
