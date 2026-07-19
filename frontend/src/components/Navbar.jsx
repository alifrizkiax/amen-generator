import { Link } from 'react-router-dom';
import { FileText } from 'lucide-react';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link to="/" className="flex items-center gap-2 text-slate-900">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand text-white">
            <FileText size={20} />
          </span>
          <span className="font-heading text-lg font-bold">
            DocGen <span className="text-brand">v1.0</span>
          </span>
        </Link>
        <Link
          to="/"
          className="hidden rounded-full border border-slate-200 px-4 py-1.5 text-sm font-semibold text-slate-600 transition hover:border-brand hover:text-brand sm:inline-block"
        >
          Menu Dokumen
        </Link>
      </div>
    </header>
  );
}
