'use client';
import { venues, sharedLinks, stats } from './data/mockData';
export default function Dashboard() {
  const recent = sharedLinks.slice(0, 4);
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        {[
          { t: 'Venues', v: stats.venues, s: 'Active venues', c: 'text-cyan-600' },
          { t: 'Total Seats Mapped', v: stats.totalSeats.toLocaleString(), s: 'Across all venues', c: 'text-blue-600' },
          { t: 'Shared Today', v: stats.sharedToday, s: 'View links sent', c: 'text-emerald-600' },
          { t: 'Active Clients', v: stats.activeClients, s: 'Viewing seats', c: 'text-purple-600' },
        ].map(c => (
          <div key={c.t} className="bg-white rounded-xl border p-5">
            <p className="text-sm text-gray-500">{c.t}</p>
            <p className={`text-2xl font-bold mt-1 ${c.c}`}>{c.v}</p>
            <p className="text-xs text-gray-400 mt-1">{c.s}</p>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border p-5">
          <h3 className="text-sm font-semibold mb-4">Venues Overview</h3>
          <div className="space-y-3">
            {venues.map(v => (
              <div key={v.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="text-sm font-medium text-gray-900">{v.name}</p>
                  <p className="text-xs text-gray-500">{v.city} · {v.sport}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-cyan-600">{v.sections} sections</p>
                  <p className="text-xs text-gray-400">Cap: {v.capacity}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-white rounded-xl border p-5">
          <h3 className="text-sm font-semibold mb-4">Recent Shared Links</h3>
          <div className="space-y-3">
            {recent.map(l => (
              <div key={l.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="text-sm font-medium text-gray-900">{l.client}</p>
                  <p className="text-xs text-gray-500">{l.venue} · {l.seat}</p>
                </div>
                <div className="text-right">
                  <span className={`text-xs font-medium px-2 py-1 rounded-full ${l.status === 'active' ? 'bg-emerald-50 text-emerald-700' : 'bg-gray-100 text-gray-500'}`}>{l.status}</span>
                  <p className="text-xs text-gray-400 mt-1">{l.views} views</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
