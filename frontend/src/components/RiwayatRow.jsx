import React from 'react';

export default function RiwayatRow({ index, row, namaAmandemen, onChange, onRemove }) {
  return (
    <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4 relative">
      <div className="flex items-center justify-between mb-3">
        <span className="rounded-full bg-amber-200/80 px-3 py-1 text-xs font-bold text-amber-900">
          Data Historis {namaAmandemen}
        </span>
        
        {onRemove && (
          <button
            type="button"
            onClick={() => onRemove(index)}
            className="text-xs font-semibold text-rose-500 hover:text-rose-700 hover:bg-rose-50 px-2.5 py-1 rounded-lg border border-rose-200 transition"
          >
            🗑 Abaikan
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">Tambahan Waktu</label>
          <input
            type="number"
            value={row.tambah_hari_riwayat || ''}
            onChange={(e) => onChange(index, 'tambah_hari_riwayat', e.target.value)}
            placeholder="0"
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
          />
        </div>

        {/* 🔴 FIELD SATUAN WAKTU BISA DIGANTI/DIPILIH */}
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">Satuan Waktu</label>
          <select
            value={row.satuan_hari_riwayat || 'Hari Kalender'}
            onChange={(e) => onChange(index, 'satuan_hari_riwayat', e.target.value)}
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
          >
            <option value="Hari Kalender">Hari Kalender</option>
            <option value="Hari Kerja">Hari Kerja</option>
            <option value="Bulan Kalender">Bulan</option>
          </select>
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">Tanggal Mulai</label>
          <input
            type="text"
            value={row.tgl_start_riwayat || ''}
            onChange={(e) => onChange(index, 'tgl_start_riwayat', e.target.value)}
            placeholder="Contoh: 19 Juli 2026"
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">Tanggal Selesai</label>
          <input
            type="text"
            value={row.tgl_selesai_riwayat || ''}
            onChange={(e) => onChange(index, 'tgl_selesai_riwayat', e.target.value)}
            placeholder="Contoh: 18 Agustus 2026"
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
          />
        </div>

        <div className="sm:col-span-2 lg:col-span-4">
          <label className="mb-1 block text-sm font-medium text-slate-700">Status Denda ({namaAmandemen})</label>
          <select
            value={row.denda_riwayat_opt || 'tanpa_denda'}
            onChange={(e) => onChange(index, 'denda_riwayat_opt', e.target.value)}
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
          >
            <option value="tanpa_denda">Tanpa Pengenaan Denda</option>
            <option value="dengan_denda">Dengan Denda Keterlambatan</option>
          </select>
        </div>
      </div>
    </div>
  );
}