import { Trash2 } from 'lucide-react';

export default function BeritaAcaraRow({ index, row, onChange, onRemove, removable }) {
  return (
    <div className="grid grid-cols-1 gap-2 sm:grid-cols-12 sm:items-end">
      <div className="sm:col-span-4">
        <label className="mb-1 block text-xs font-bold text-slate-600">Judul Dokumen</label>
        <input
          type="text"
          required
          className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
          name="J_DOK[]"
          value={row.J_DOK}
          onChange={(e) => onChange(index, 'J_DOK', e.target.value)}
        />
      </div>
      <div className="sm:col-span-4">
        <label className="mb-1 block text-xs font-bold text-slate-600">Nomor Dokumen</label>
        <input
          type="text"
          required
          className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
          name="NO_BAKP[]"
          value={row.NO_BAKP}
          onChange={(e) => onChange(index, 'NO_BAKP', e.target.value)}
        />
      </div>
      <div className="sm:col-span-3">
        <label className="mb-1 block text-xs font-bold text-slate-600">Tanggal Dokumen</label>
        <input
          type="text"
          required
          className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
          name="TGL_BAKP[]"
          value={row.TGL_BAKP}
          onChange={(e) => onChange(index, 'TGL_BAKP', e.target.value)}
        />
      </div>
      <div className="sm:col-span-1">
        <button
          type="button"
          onClick={() => onRemove(index)}
          disabled={!removable}
          className="flex w-full items-center justify-center rounded-lg border border-rose-200 py-2 text-rose-500 transition hover:bg-rose-50 disabled:cursor-not-allowed disabled:border-slate-200 disabled:text-slate-300 disabled:hover:bg-transparent"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );
}
