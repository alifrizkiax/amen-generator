import { Clock3, DollarSign, PackageCheck, Calculator, ListOrdered, Save } from 'lucide-react';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import MenuCard from '../components/MenuCard.jsx';

const highlights = [
  { icon: PackageCheck, text: '4 dokumen dibundel otomatis: Pokok + Lampiran B, C, D' },
  { icon: Calculator, text: 'Akumulasi durasi & format terbilang dihitung otomatis' },
  { icon: ListOrdered, text: 'Penomoran lampiran (B/C/D) menyesuaikan nomor amandemen' },
  { icon: Save, text: 'Draf tersimpan otomatis di browser Anda' },
];

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <Navbar />

      <main className="flex-1">
        <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <h1 className="font-heading text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl lg:text-5xl">
                Generator Dokumen{' '}
                <span className="text-brand">Amandemen Kontrak</span>
              </h1>
              <p className="mt-5 max-w-lg text-base text-slate-600 sm:text-lg">
                Susun dan unduh berkas amandemen kontrak lengkap &mdash; dokumen pokok,
                lampiran, dan perhitungan waktu &mdash; hanya dalam beberapa langkah.
              </p>
              <a
                href="#menu"
                className="mt-8 inline-flex items-center rounded-full bg-brand px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-brand-dark"
              >
                Pilih Jenis Amandemen
              </a>
            </div>

            <div className="relative">
              <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xl sm:p-8">
                <p className="mb-4 font-heading text-sm font-bold uppercase tracking-wide text-brand">
                  Yang bisa DocGen otomatiskan
                </p>
                <ul className="space-y-4">
                  {highlights.map(({ icon: Icon, text }) => (
                    <li key={text} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-light text-brand">
                        <Icon size={16} />
                      </span>
                      <span className="text-sm text-slate-600">{text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="menu" className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
          <div className="mb-8">
            <h2 className="font-heading text-2xl font-bold text-slate-900">
              Pilih Jenis Amandemen
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Silakan pilih jenis dokumen amandemen kontrak yang ingin Anda buat hari
              ini.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <MenuCard
              icon={Clock3}
              title="Amandemen Waktu"
              description="Gunakan ini jika perubahan hanya mencakup perpanjangan durasi pelaksanaan kerja (MPL), tanpa ada penambahan biaya kontrak pokok."
              href="/amandemen-waktu"
            />
            <MenuCard
              icon={DollarSign}
              title="Amandemen Biaya / Lingkup"
              description="Digunakan untuk amandemen yang mengakibatkan perubahan harga kontrak, tambah/kurang volume pekerjaan, maupun eskalasi nilai."
              disabled
              badge="Coming Soon"
            />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
