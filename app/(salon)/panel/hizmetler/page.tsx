"use client";

import { useState } from "react";
import { Plus, Pencil, Trash2, Clock, ToggleLeft, ToggleRight } from "lucide-react";
import { formatCurrency, formatDuration } from "@/lib/utils";
import { MOCK_SERVICES, MOCK_SERVICE_CATEGORIES } from "@/data/mock";

export default function HizmetlerPage() {
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);

  const categories = MOCK_SERVICE_CATEGORIES.filter(c => c.salonId === "salon-1");
  const services = MOCK_SERVICES.filter(s => s.salonId === "salon-1");

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display font-bold text-2xl text-accent">Hizmetler</h1>
          <p className="text-sand-500 text-sm mt-1">Salon hizmetlerinizi yönetin</p>
        </div>
        <button onClick={() => setShowForm(true)} className="btn-primary btn-sm">
          <Plus className="w-4 h-4" /> Hizmet Ekle
        </button>
      </div>

      {/* Add/Edit form */}
      {showForm && (
        <div className="card p-6">
          <h2 className="font-semibold text-accent mb-5">{editId ? "Hizmet Düzenle" : "Yeni Hizmet Ekle"}</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-accent mb-1.5 block">Hizmet Adı</label>
              <input type="text" className="input" placeholder="örn. Saç Kesimi" />
            </div>
            <div>
              <label className="text-sm font-medium text-accent mb-1.5 block">Kategori</label>
              <select className="input">
                {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-accent mb-1.5 block">Fiyat (₺)</label>
              <input type="number" className="input" placeholder="250" />
            </div>
            <div>
              <label className="text-sm font-medium text-accent mb-1.5 block">Süre (dakika)</label>
              <input type="number" className="input" placeholder="45" />
            </div>
            <div className="sm:col-span-2">
              <label className="text-sm font-medium text-accent mb-1.5 block">Açıklama (isteğe bağlı)</label>
              <textarea className="input resize-none" rows={2} placeholder="Hizmet açıklaması..." />
            </div>
            <div>
              <label className="text-sm font-medium text-accent mb-1.5 block">Hazırlık Tamponu (dk)</label>
              <input type="number" className="input" placeholder="0" defaultValue={0} />
            </div>
            <div>
              <label className="text-sm font-medium text-accent mb-1.5 block">Temizlik Tamponu (dk)</label>
              <input type="number" className="input" placeholder="5" defaultValue={5} />
            </div>
          </div>
          <div className="flex gap-3 mt-5">
            <button className="btn-primary">Kaydet</button>
            <button onClick={() => { setShowForm(false); setEditId(null); }} className="btn-secondary">İptal</button>
          </div>
        </div>
      )}

      {/* Services by category */}
      <div className="space-y-6">
        {categories.map((cat) => {
          const catServices = services.filter(s => s.categoryId === cat.id);
          return (
            <div key={cat.id} className="card overflow-hidden">
              <div className="bg-sand-50 px-5 py-3 border-b border-sand-100 flex items-center justify-between">
                <h2 className="font-semibold text-accent text-sm">{cat.name}</h2>
                <span className="text-xs text-sand-400">{catServices.length} hizmet</span>
              </div>
              <div className="divide-y divide-sand-50">
                {catServices.map((service) => (
                  <div key={service.id} className="flex items-center gap-4 px-5 py-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="font-medium text-accent text-sm">{service.name}</p>
                        {!service.isActive && (
                          <span className="text-xs bg-sand-100 text-sand-500 px-2 py-0.5 rounded-full">Pasif</span>
                        )}
                      </div>
                      {service.description && <p className="text-xs text-sand-400 mt-0.5">{service.description}</p>}
                      <div className="flex items-center gap-3 mt-1">
                        <span className="flex items-center gap-1 text-xs text-sand-400">
                          <Clock className="w-3 h-3" /> {formatDuration(service.duration)}
                        </span>
                        {(service.prepBuffer > 0 || service.cleanupBuffer > 0) && (
                          <span className="text-xs text-sand-300">
                            +{service.prepBuffer + service.cleanupBuffer} dk tampon
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-accent">{formatCurrency(service.price)}</p>
                    </div>
                    <div className="flex items-center gap-1 flex-shrink-0">
                      <button title={service.isActive ? "Pasife al" : "Aktife al"} className="btn-ghost p-2 text-sand-400 hover:text-primary-600">
                        {service.isActive ? <ToggleRight className="w-5 h-5 text-emerald-500" /> : <ToggleLeft className="w-5 h-5" />}
                      </button>
                      <button onClick={() => { setEditId(service.id); setShowForm(true); }} className="btn-ghost p-2 text-sand-400 hover:text-accent">
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button className="btn-ghost p-2 text-sand-400 hover:text-red-500">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
                {catServices.length === 0 && (
                  <div className="px-5 py-4 text-sm text-sand-400">Bu kategoride hizmet yok</div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
