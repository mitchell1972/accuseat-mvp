'use client';
import { sharedLinks } from '../data/mockData';
export default function SharedLinksPage() {
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div><h1 className="text-2xl font-bold text-gray-900">Shared Links</h1><p className="text-sm text-gray-500 mt-1">{sharedLinks.length} links created</p></div>
        <button className="px-4 py-2 bg-cyan-600 text-white text-sm font-medium rounded-lg hover:bg-cyan-700">+ New Link</button>
      </div>
      <div className="bg-white rounded-xl border overflow-hidden">
        <table className="w-full">
          <thead><tr className="bg-gray-50 border-b">
            {['Client', 'Venue', 'Seat', 'Date', 'Views', 'Status', 'Actions'].map(h => (
              <th key={h} className="text-left text-xs font-semibold text-gray-500 px-4 py-3">{h}</th>
            ))}
          </tr></thead>
          <tbody>
            {sharedLinks.map(l => (
              <tr key={l.id} className="border-b last:border-0 hover:bg-gray-50">
                <td className="px-4 py-3"><p className="text-sm font-medium text-gray-900">{l.client}</p></td>
                <td className="px-4 py-3 text-sm text-gray-600">{l.venue}</td>
                <td className="px-4 py-3 text-sm text-gray-600">{l.seat}</td>
                <td className="px-4 py-3 text-sm text-gray-500">{l.date}</td>
                <td className="px-4 py-3 text-sm font-medium text-gray-900">{l.views}</td>
                <td className="px-4 py-3">
                  <span className={`text-xs font-medium px-2 py-1 rounded-full ${l.status === 'active' ? 'bg-emerald-50 text-emerald-700' : 'bg-gray-100 text-gray-500'}`}>{l.status}</span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-2">
                    <button className="text-xs text-cyan-600 hover:underline">Copy Link</button>
                    <button className="text-xs text-gray-400 hover:text-red-500">Revoke</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
