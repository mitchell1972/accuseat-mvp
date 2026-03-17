'use client';
export default function SettingsPage() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Settings</h1>
      <div className="space-y-6 max-w-2xl">
        <div className="bg-white rounded-xl border p-5">
          <h3 className="text-sm font-semibold mb-4">Organization</h3>
          <div className="space-y-3">
            {[{ l: 'Company Name', v: 'AccuSeat Demo Corp' }, { l: 'Email', v: 'admin@accuseat.io' }, { l: 'Plan', v: 'Professional' }].map(f => (
              <div key={f.l} className="flex items-center justify-between">
                <span className="text-sm text-gray-500">{f.l}</span>
                <span className="text-sm font-medium text-gray-900">{f.v}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-white rounded-xl border p-5">
          <h3 className="text-sm font-semibold mb-4">Photo Upload Settings</h3>
          <div className="space-y-3">
            {[{ l: 'Default Quality', v: 'High (4K)' }, { l: 'Auto-crop', v: 'Enabled' }, { l: 'Watermark', v: 'AccuSeat logo' }, { l: 'Storage Used', v: '24.5 GB / 100 GB' }].map(f => (
              <div key={f.l} className="flex items-center justify-between">
                <span className="text-sm text-gray-500">{f.l}</span>
                <span className="text-sm font-medium text-gray-900">{f.v}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-white rounded-xl border p-5">
          <h3 className="text-sm font-semibold mb-4">Sharing Defaults</h3>
          <div className="space-y-3">
            {[{ l: 'Link Expiry', v: '7 days' }, { l: 'Max Views', v: 'Unlimited' }, { l: 'Branding', v: 'Custom logo enabled' }, { l: 'Analytics', v: 'Track views & engagement' }].map(f => (
              <div key={f.l} className="flex items-center justify-between">
                <span className="text-sm text-gray-500">{f.l}</span>
                <span className="text-sm font-medium text-gray-900">{f.v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
