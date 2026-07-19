import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Lock } from 'lucide-react';

export default function MenuCard({ icon: Icon, title, description, href, disabled = false, badge }) {
  const [showNote, setShowNote] = useState(false);

  if (disabled) {
    return (
      <div>
        <button
          type="button"
          onClick={() => setShowNote((v) => !v)}
          className="relative w-full rounded-2xl border border-slate-100 bg-white p-6 text-left shadow-sm transition hover:shadow-md"
          aria-expanded={showNote}
        >
          {badge && (
            <span className="absolute right-4 top-4 rounded-full bg-slate-200 px-3 py-1 text-xs font-semibold text-slate-600">
              {badge}
            </span>
          )}
          <span className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-slate-200 text-slate-500">
            <Icon size={26} />
          </span>
          <h3 className="mb-2 font-heading text-lg font-bold text-slate-500">{title}</h3>
          <p className="mb-6 text-sm text-slate-400">{description}</p>
          <span className="inline-flex items-center gap-2 text-sm font-bold text-slate-400">
            Belum Tersedia <Lock size={16} />
          </span>
        </button>
        {showNote && (
          <p className="mt-2 rounded-lg bg-slate-100 px-4 py-2 text-sm text-slate-600">
            Fitur ini masih dalam tahap pengembangan. Coba lagi lain waktu, ya!
          </p>
        )}
      </div>
    );
  }

  return (
    <Link
      to={href}
      className="group block rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
    >
      <span className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-brand text-white">
        <Icon size={26} />
      </span>
      <h3 className="mb-2 font-heading text-lg font-bold text-slate-900">{title}</h3>
      <p className="mb-6 text-sm text-slate-500">{description}</p>
      <span className="inline-flex items-center gap-2 text-sm font-bold text-brand">
        Mulai Buat Dokumen
        <ArrowRight size={16} className="transition group-hover:translate-x-1" />
      </span>
    </Link>
  );
}
