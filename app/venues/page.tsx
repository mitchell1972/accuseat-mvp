'use client';
import { venues } from '../data/mockData';
const sportColors: Record<string, string> = { Basketball: 'bg-orange-100 text-orange-700', Baseball: 'bg-green-100 text-green-700', Football: 'bg-blue-100 text-blue-700' };
export default function VenuesPage() {
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div><h1 className="text-2xl font-bold text-gray-900">Venues</h1><p className="text-sm text-gray-500 mt-1">{venues.length} venues managed</p></div>
        <button className="px-4 py-2 bg-cyan-600 text-white text-sm font-medium rounded-lg hover:bg-cyan-700">+ Add Venue</button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {venues.map(v => (
          <div key={v.id} className="bg-white rounded-xl border p-5 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div><h3 className="text-sm font-semibold text-gray-900">{v.name}</h3><p className="text-xs text-gray-500">{v.city}</p></div>
              <span className={`text-xs font-medium px-2 py-1 rounded-full ${sportColors[v.sport] || 'bg-gray-100 text-gray-700'}`}>{v.sport}</span>
            </div>
            <div className="grid grid-cols-2 gap-3 mb-3">
              <div className="bg-gray-50 rounded-lg p-2 text-center"><p className="text-lg font-bold text-cyan-600">{v.sections}</p><p className="text-xs text-gray-500">Sections</p></div>
              <div className="bg-gray-50 rounded-lg p-2 text-center"><p className="text-lg font-bold text-gray-900">{v.capacity}</p><p className="text-xs text-gray-500">Capacity</p></div>
            </div>
            <div className="flex items-center justify-between">
              <p className="text-xs text-gray-400">Updated {v.lastUpdated}</p>
              <button className="text-xs text-cyan-600 font-medium hover:underline">View Sections →</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
