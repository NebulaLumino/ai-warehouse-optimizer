'use client';
import { useState } from 'react';

export default function WarehouseOptimizerPage() {
  const [form, setForm] = useState({
    warehouseDimensions: '',
    productCategories: '',
    pickFrequency: '',
    dockPositions: '',
    safetyRules: '',
  });
  const [report, setReport] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setReport('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Generation failed');
      setReport(data.report || '');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-cyan-600 bg-clip-text text-transparent mb-3">
            🏭 AI Warehouse Layout & Inventory Optimizer
          </h1>
          <p className="text-gray-400 text-lg">Optimize warehouse zones, SKU placement, and material flow</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-gray-900/60 border border-gray-800 rounded-2xl p-8 mb-8 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Warehouse Dimensions</label>
              <input
                type="text"
                placeholder="e.g., 200ft x 100ft, 20ft clear height"
                value={form.warehouseDimensions}
                onChange={e => setForm({ ...form, warehouseDimensions: e.target.value })}
                className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:ring-2 focus:ring-cyan-500 focus:outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Pick Frequency (ABC Analysis)</label>
              <input
                type="text"
                placeholder="e.g., A: 20% SKUs (60% picks), B: 30% SKUs..."
                value={form.pickFrequency}
                onChange={e => setForm({ ...form, pickFrequency: e.target.value })}
                className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:ring-2 focus:ring-cyan-500 focus:outline-none"
                required
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Product Categories & SKU Count</label>
            <textarea
              placeholder="List product categories, typical SKU count, weight/size ranges&#10;e.g., Electronics (500 SKUs, small), Apparel (1,200 SKUs, medium), Home Goods (300 SKUs, mixed sizes)"
              value={form.productCategories}
              onChange={e => setForm({ ...form, productCategories: e.target.value })}
              rows={3}
              className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:ring-2 focus:ring-cyan-500 focus:outline-none resize-none"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Receiving & Shipping Dock Positions</label>
            <input
              type="text"
              placeholder="e.g., Receiving dock: North wall, 4 bays; Shipping dock: South wall, 6 bays"
              value={form.dockPositions}
              onChange={e => setForm({ ...form, dockPositions: e.target.value })}
              className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:ring-2 focus:ring-cyan-500 focus:outline-none"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Safety Rules & Restrictions</label>
            <input
              type="text"
              placeholder="e.g., No forklift in pedestrian zones, 18in sprinkler clearance required, max rack height 12ft"
              value={form.safetyRules}
              onChange={e => setForm({ ...form, safetyRules: e.target.value })}
              className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:ring-2 focus:ring-cyan-500 focus:outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 rounded-xl font-semibold text-lg bg-gradient-to-r from-cyan-600 to-cyan-800 hover:from-cyan-500 hover:to-cyan-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-cyan-900/40"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
                Generating Layout Plan...
              </span>
            ) : '🏭 Generate Warehouse Layout'}
          </button>
          {error && <p className="text-red-400 text-sm text-center">{error}</p>}
        </form>

        {report && (
          <div className="bg-gray-900/60 border border-cyan-900/50 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-cyan-400 mb-6">📋 Warehouse Layout Report</h2>
            <div className="prose prose-invert prose-cyan max-w-none text-gray-300 whitespace-pre-wrap">{report}</div>
          </div>
        )}
      </div>
    </main>
  );
}
