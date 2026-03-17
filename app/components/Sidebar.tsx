'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
const basePath = '/accuseat-mvp';
const nav = [
  { name: 'Dashboard', href: '/', icon: '📊' },
  { name: 'Venues', href: '/venues', icon: '🏟️' },
  { name: 'Seat Views', href: '/seats', icon: '🪑' },
  { name: 'Shared Links', href: '/shared', icon: '🔗' },
  { name: 'Settings', href: '/settings', icon: '⚙️' },
];
export default function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="w-64 bg-gray-900 text-white min-h-screen flex flex-col">
      <div className="p-5 border-b border-gray-700">
        <h1 className="text-xl font-bold text-cyan-400">AccuSeat</h1>
        <p className="text-xs text-gray-400 mt-1">360° Venue Views</p>
      </div>
      <nav className="flex-1 p-3 space-y-1">
        {nav.map(n => {
          const full = basePath + n.href;
          const active = pathname === full || (n.href !== '/' && pathname.startsWith(full));
          return (
            <Link key={n.name} href={n.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${active ? 'bg-cyan-600 text-white' : 'text-gray-300 hover:bg-gray-800'}`}>
              <span>{n.icon}</span>{n.name}
            </Link>
          );
        })}
      </nav>
      <div className="p-4 border-t border-gray-700">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-cyan-600 flex items-center justify-center text-sm font-bold">M</div>
          <div><p className="text-sm font-medium">Mitchell A.</p><p className="text-xs text-gray-400">Admin</p></div>
        </div>
      </div>
    </aside>
  );
}
