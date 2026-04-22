"use client";
import { useState } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { MOCK_STAFF } from "@/data/mock";

export default function PersonelPage() {
  const [showForm, setShowForm] = useState(false);
  const staff = MOCK_STAFF.filter(s => s.salonId === "salon-1");
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div><h1 className="font-display font-bold text-2xl text-accent">Personel</h1><p className="text-sand-500 text-sm mt-1">Salon personelinizi yönetin</p></div>
        <button onClick={() => setShowForm(true)} className="btn-primary btn-sm"><Plus className="w-4 h-4" /> Personel Ekle</button>
      </div>
      {showForm && (
        <div className="card p-6">
          <h2 className="font-semibold text-accent mb-4">Yeni Personel Ekle</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div><label className="text-sm font-medium text-accent mb-1.5 block">Ad Soyad</label><input type="text" className="input" placeholder="Personel adı" /></div>
            <div><label className="text-sm font-medium text-accent mb-1.5 block">Unvan</label><input type="text" className="input" placeholder="örn. Baş Stilist" /></div>
            <div className="sm:col-span-2"><label className="text-sm font-medium text-accent mb-1.5 block">Biyografi</label><textarea className="input resize-none" rows={2} placeholder="Kısa biyografi..." /></div>
          </div>
          <div className="flex gap-3 mt-4"><button className="btn-primary">Kaydet</button><button onClick={() => setShowForm(false)} className="btn-secondary">İptal</button></div>
        </div>
      )}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {staff.map(member => (
          <div key={member.id} className="card p-5">
            <div className="flex items-start gap-3">
              {member.photo ? <img src={member.photo} alt={member.name} className="w-14 h-14 rounded-xl object-cover flex-shrink-0" /> :
                <div className="w-14 h-14 gradient-gold rounded-xl flex items-center justify-center flex-shrink-0"><span className="text-white font-bold text-lg">{member.name[0]}</span></div>}
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-accent">{member.name}</p>
                {member.title && <p className="text-xs text-primary-600 mt-0.5">{member.title}</p>}
                {member.bio && <p className="text-xs text-sand-500 mt-1 line-clamp-2">{member.bio}</p>}
              </div>
            </div>
            <div className="flex gap-2 mt-4 pt-3 border-t border-sand-100">
              <button className="btn-secondary btn-sm flex-1 justify-center"><Pencil className="w-3.5 h-3.5" /> Düzenle</button>
              <button className="btn-ghost btn-sm text-red-400 hover:text-red-600 hover:bg-red-50"><Trash2 className="w-4 h-4" /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
