import { Trash2 } from 'lucide-react';

export default function RiwayatRow({ index, row, namaAmandemen, onChange, onRemove }) {
  return (
    <div className="relative rounded-xl border border-amber-200 bg-amber-50 p-4">
      <input type="hidden" name="nama_amandemen_riwayat[]" value={namaAmandemen} />
      <div className="mb-3 flex items-center justify-between">
        <span className="rounded-full bg-amber-200 px-3 py-1 text-xs font-bold text-amber-800">
          Data Historis {namaAmandemen}
        </span>
        <button
          type="button"
          onClick={() => onRemove(index)}
          title="Amandemen ini tidak mengubah waktu"
          className="inline-flex items-center gap-1 rounded-full border border-rose-200 px-3 py-1 text-xs font-semibold text-rose-500 transition hover:bg-rose-50"
        >
          <Trash2 size={14} /> Abaikan
        </button>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
        <div className="sm:col-span-3">
          <label className="mb-1 block text-xs font-bold text-slate-600">Tambahan Waktu</label>
          <input
            type="number"
            required
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
            name="tambah_hari_riwayat[]"
            value={row.tambah_hari_riwayat}
            onChange={(e) => onChange(index, 'tambah_hari_riwayat', e.target.value)}
          />
        </div>
        <div className="sm:col-span-4">
          <label className="mb-1 block text-xs font-bold text-slate-600">Tanggal Mulai</label>
          <input
            type="text"
            required
            placeholder={`Tgl Mulai ${namaAmandemen}`}
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
            name="tgl_start_riwayat[]"
            value={row.tgl_start_riwayat}
            onChange={(e) => onChange(index, 'tgl_start_riwayat', e.target.value)}
          />
        </div>
        <div className="sm:col-span-5">
          <label className="mb-1 block text-xs font-bold text-slate-600">Tanggal Selesai</label>
          <input
            type="text"
            required
            placeholder={`Tgl Selesai ${namaAmandemen}`}
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
            name="tgl_selesai_riwayat[]"
            value={row.tgl_selesai_riwayat}
            onChange={(e) => onChange(index, 'tgl_selesai_riwayat', e.target.value)}
          />
        </div>
        <div className="sm:col-span-12">
          <label className="mb-1 block text-xs font-bold text-slate-600">
            Status Denda ({namaAmandemen})
          </label>
          <select
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
            name="denda_riwayat_opt[]"
            value={row.denda_riwayat_opt}
            onChange={(e) => onChange(index, 'denda_riwayat_opt', e.target.value)}
          >
            <option value="tanpa_denda">Tanpa Denda (Murni Perpanjangan)</option>
            <option value="dengan_denda">Dengan Denda Keterlambatan</option>
          </select>
        </div>
      </div>
    </div>
  );
}
