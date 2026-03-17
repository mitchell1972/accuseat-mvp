'use client';
import { useState } from 'react';
import { sections } from '../data/mockData';
const tierColors: Record<string, string> = { Premium: 'bg-amber-100 text-amber-700', Club: 'bg-purple-100 text-purple-700', Standard: 'bg-blue-100 text-blue-700', Luxury: 'bg-rose-100 text-rose-700', VIP: 'bg-emerald-100 text-emerald-700' };
export default function SeatsPage() {
  const [selected, setSelected] = useState<number | null>(null);
  const sel = sections.find(s => s.id === selected);
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div><h1 className="text-2xl font-bold text-gray-900">Seat Views</h1><p className="text-sm text-gray-500 mt-1">Madison Square Garden — {sections.length} sections</p></div>
        <button className="px-4 py-2 bg-cyan-600 text-white text-sm font-medium rounded-lg hover:bg-cyan-700">+ Upload Photos</button>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-2">
          <h3 className="text-sm font-semibold text-gray-700 mb-3">Sections</h3>
          {sections.map(s => (
            <button key={s.id} onClick={() => setSelected(s.id)}
              className={`w-full text-left p-3 rounded-lg border transition-colors ${selected === s.id ? 'border-cyan-500 bg-cyan-50' : 'bg-white hover:bg-gray-50'}`}>
              <div className="flex items-center justify-between">
                <div><p className="text-sm font-medium text-gray-900">{s.name}</p><p className="text-xs text-gray-500">{s.zone} · Rows {s.rows}</p></div>
                <span className={`text-xs font-medium px-2 py-1 rounded-full ${tierColors[s.tier]}`}>{s.tier}</span>
              </div>
              <div className="flex gap-4 mt-2 text-xs text-gray-400">
                <span>{s.seats} seats</span><span>{s.photos} photos</span>
              </div>
            </button>
          ))}
        </div>
        <div className="lg:col-span-2">
          {sel ? (
            <div className="bg-white rounded-xl border p-5">
              <div className="flex items-center justify-between mb-4">
                <div><h3 className="text-lg font-semibold text-gray-900">{sel.name}</h3><p className="text-sm text-gray-500">{sel.zone} · {sel.tier}</p></div>
                <button className="px-3 py-1.5 text-sm bg-cyan-600 text-white rounded-lg hover:bg-cyan-700">Share View</button>
              </div>
              <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl h-80 flex items-center justify-center mb-4 border-2 border-dashed border-cyan-200">
                <div className="text-center">
                  <div className="text-5xl mb-3">🏟️</div>
                  <p className="text-sm font-medium text-cyan-700">360° View — {sel.name}</p>
                  <p className="text-xs text-cyan-500 mt-1">Rows {sel.rows} · {sel.seats} seats</p>
                  <p className="text-xs text-gray-400 mt-2">Interactive panoramic view would render here</p>
                </div>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="bg-gray-100 rounded-lg h-20 flex items-center justify-center text-gray-400 text-xs">Photo {i + 1}</div>
                ))}
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-xl border p-10 flex items-center justify-center h-full">
              <div className="text-center text-gray-400"><div className="text-4xl mb-2">👈</div><p className="text-sm">Select a section to view seat photos</p></div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
