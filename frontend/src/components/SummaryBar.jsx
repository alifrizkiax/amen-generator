import { Link } from 'react-router-dom';
import { Home, Sparkles, RotateCcw, ClipboardPaste } from 'lucide-react';

export default function SummaryBar({ amandemenLabel, judulPekerjaan, onFillDummy, onReset, onPastePrisma }) {
  return (
    <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
      <div className="flex items-center gap-3">
        <Link
          to="/"
          title="Kembali ke menu"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition hover:border-brand hover:text-brand"
        >
          <Home size={16} />
        </Link>
        <div className="leading-tight">
          <p className="text-xs font-semibold uppercase tracking-wide text-brand">{amandemenLabel}</p>
          <p className="text-sm font-bold text-slate-800">
            {judulPekerjaan || 'Judul pekerjaan belum diisi'}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        {/* Tombol Paste dari PRISMA */}
        <button
          type="button"
          onClick={onPastePrisma}
          className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-700"
        >
          <ClipboardPaste size={14} /> Paste dari PRISMA
        </button>

        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-500 transition hover:border-rose-300 hover:text-rose-500"
        >
          <RotateCcw size={14} /> Mulai Baru
        </button>
        <button
          type="button"
          onClick={onFillDummy}
          className="inline-flex items-center gap-1.5 rounded-full bg-amber-400 px-3 py-1.5 text-xs font-bold text-amber-950 shadow-sm transition hover:bg-amber-300"
        >
          <Sparkles size={14} /> Pake Data Dummy
        </button>
      </div>
    </div>
  );
}