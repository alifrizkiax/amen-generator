import { createRef, useEffect, useRef, useState } from 'react';
import {
  Users,
  FileText,
  ShieldCheck,
  CalendarRange,
  Receipt,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  PlusCircle,
  Archive,
  X,
} from 'lucide-react';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import SummaryBar from '../components/SummaryBar.jsx';
import StepDock from '../components/StepDock.jsx';
import StepPanel from '../components/StepPanel.jsx';
import BeritaAcaraRow from '../components/BeritaAcaraRow.jsx';
import RiwayatRow from '../components/RiwayatRow.jsx';
import useDraftAutosave from '../hooks/useDraftAutosave.js';
import {
  defaultPoin24,
  dummyFields,
  dummyBeritaAcara,
  dummyRiwayatOverride,
} from '../data/dummyData.js';

const DRAFT_KEY = 'amen-generator:amandemen-waktu-draft';

const ROMAWI_KE_ANGKA = {
  'AMANDEMEN I': 1,
  'AMANDEMEN II': 2,
  'AMANDEMEN III': 3,
  'AMANDEMEN IV': 4,
  'AMANDEMEN V': 5,
};
const ANGKA_KE_ROMAWI = ['', 'I', 'II', 'III', 'IV', 'V'];

function getCurrentMonth() {
  const date = new Date();
  const namaBulan = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
  ];
  return `${namaBulan[date.getMonth()]}`;
}

function SearchableField({
  label,
  name,
  value,
  onChange,
  options = [],
  placeholder = 'Cari atau ketik...',
  required = true,
  className = '',
}) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  const filteredOptions = options.filter((opt) =>
    opt.toLowerCase().includes((value || '').toLowerCase())
  );

  useEffect(() => {
    function handleClickOutside(event) {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <label className="mb-1 block text-sm font-medium text-slate-700">{label}</label>
      
      <div className="relative">
        <input
          type="text"
          name={name}
          value={value}
          placeholder={placeholder}
          required={required}
          autoComplete="off" // 👈 TAMBAHKAN INI UNTUK MATIKAN HISTORY AUTOFILL BROWSER
          onFocus={() => setIsOpen(true)}
          onChange={(e) => {
            onChange(name, e.target.value);
            setIsOpen(true);
          }}
          className="w-full rounded-lg border border-slate-200 px-3 py-2 pr-8 text-sm focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
        />
        
        <div 
          onClick={() => setIsOpen(!isOpen)}
          className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer text-slate-400 hover:text-slate-600"
        >
          <svg className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>

      {isOpen && (
        <ul className="absolute z-50 mt-1 max-h-60 w-full overflow-auto rounded-lg border border-slate-200 bg-white py-1 shadow-lg ring-1 ring-black/5">
          {filteredOptions.length > 0 ? (
            filteredOptions.map((opt, idx) => (
              <li
                key={idx}
                onClick={() => {
                  onChange(name, opt);
                  setIsOpen(false);
                }}
                className="cursor-pointer px-3 py-2 text-sm text-slate-700 transition hover:bg-brand-light hover:font-medium hover:text-brand"
              >
                {opt}
              </li>
            ))
          ) : (
            <li className="px-3 py-2 text-xs italic text-slate-400">
              Tidak ada opsi cocok. Kamu tetap bisa mengetik manual.
            </li>
          )}
        </ul>
      )}
    </div>
  );
}

const OPSI_JABATAN_PERUSAHAAN = [
  'Executive General Manager Refinery Unit Cilacap',
  'Group Head Operation & Manufacturing Refinery Unit Cilacap',
  'Area Manager Asset Operation Refinery Unit Cilacap',
  'Manager Maintenance Planning & Support Refinery Unit Cilacap',
  'Manager Turn Around Refinery Unit Cilacap',
  'Manager Engineering & Development Refinery Unit Cilacap',
  'Manager Procurement Refinery Unit Cilacap',
  'Manager HSSE Refinery Unit Cilacap',
  'Manager HC Refinery Unit Cilacap',
  'Area Manager Legal Counsel Refinery Unit Cilacap',
  'Area Manager Communication Relation & CSR Refinery Unit Cilacap',
  'Area Manager Risk Management Refinery Unit Cilacap',
  'Area Manager IT Refinery Unit Cilacap',
  'Manager Reliability Refinery Unit Cilacap',
];

const INITIAL_FIELDS = {
  amandemen_lingkup_opt: false,
  AMANDEMEN_QTT: '',
  JUDUL_PEKERJAAN: '',
  NO_SPB: '',
  bulan_amandemen: getCurrentMonth(),
  PERUSAHAAN_OPT: 'PERUSAHAAN',
  PEJABAT_TTD_AMEN: '',
  JABATAN_TTD_AMEN: '',
  NAMA_KONTRAKTOR: '',
  alamat_kontraktor: '',
  KONTRAKTOR_OPT: 'KONTRAKTOR',
  NAMA_TTD_KONTRAKTOR: '',
  JABATAN_TTD_KONTRAKTOR: '',
  judul_spb: '',
  jaminan_opt: 'ya',
  tanggal_spb: '',
  HARGA_KONTRAK: '',
  Lampiran_B: 'Lampiran B',
  Lampiran_C: 'Lampiran C',
  Lampiran_D: 'Lampiran D',
  jenis_kontrak_opt: 'unit_price',
  total_MPP_KONTRAK: '',
  satuan_hari_KONTRAK: 'Hari Kalender',
  MPL_KONTRAK: '',
  SATUAN_HARI_MPL: 'Hari Kalender',
  tgl_start_kontrak: '',
  tgl_selesai_kontrak: '',
  tambah_hari: '',
  SATUAN_HARI: 'Hari Kalender',
  tgl_start_amandemen: '',
  tgl_selesai_amandemen: '',
  denda_opt: 'tanpa dikenakan denda',
  poin_pembayaran1: '',
  ISI_PASAL_24: defaultPoin24,
};

const INITIAL_BERITA_ACARA = [
  { J_DOK: 'Berita Acara Kesepakatan Bersama', NO_BAKP: '', TGL_BAKP: '' },
];

function computeAmandemenDerivedState(value) {
  const angka = ROMAWI_KE_ANGKA[value] || 1;
  const suffix = angka > 1 ? `-${angka}` : '';
  const lampiran = {
    Lampiran_B: `Lampiran B${suffix}`,
    Lampiran_C: `Lampiran C${suffix}`,
    Lampiran_D: `Lampiran D${suffix}`,
  };
  const riwayat =
    angka > 1
      ? Array.from({ length: angka - 1 }, (_, i) => ({
          namaAmandemen: `AMANDEMEN ${ANGKA_KE_ROMAWI[i + 1]}`,
          tambah_hari_riwayat: '0',
          tgl_start_riwayat: '',
          tgl_selesai_riwayat: '',
          denda_riwayat_opt: 'tanpa_denda',
        }))
      : [];
  return { lampiran, riwayat };
}

const STEPS = [
  { id: 'pihak', label: 'Pihak & Legalitas', icon: Users, color: 'blue' },
  { id: 'referensi', label: 'Referensi Kontrak', icon: FileText, color: 'purple' },
  { id: 'berita-acara', label: 'Berita Acara', icon: ShieldCheck, color: 'green' },
  { id: 'waktu', label: 'Waktu & Durasi', icon: CalendarRange, color: 'orange' },
  { id: 'lampiran-c', label: 'Lampiran C', icon: Receipt, color: 'red' },
  { id: 'review', label: 'Review & Generate', icon: CheckCircle2, color: 'brand' },
];

function Field({
  label,
  name,
  value,
  onChange,
  type = 'text',
  required = true,
  placeholder,
  readOnly = false,
  className = '',
}) {
  return (
    <div className={className}>
      <label className="mb-1 block text-sm font-medium text-slate-700">{label}</label>
      <input
        type={type}
        name={name}
        value={value}
        placeholder={placeholder}
        required={required}
        readOnly={readOnly}
        onChange={(e) => onChange(name, e.target.value)}
        className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-1 ${
          readOnly
            ? 'border-slate-200 bg-slate-50 text-slate-500'
            : 'border-slate-200 focus:border-brand focus:ring-brand'
        }`}
      />
    </div>
  );
}


function SelectField({ label, name, value, onChange, options, required = true, className = '' }) {
  return (
    <div className={className}>
      <label className="mb-1 block text-sm font-medium text-slate-700">{label}</label>
      <select
        name={name}
        value={value}
        required={required}
        onChange={(e) => onChange(name, e.target.value)}
        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export default function AmandemenWaktu() {
  const [fields, setFields] = useState(INITIAL_FIELDS);
  const [beritaAcaraRows, setBeritaAcaraRows] = useState(INITIAL_BERITA_ACARA);
  const [riwayatRows, setRiwayatRows] = useState([]);
  const [stepIndex, setStepIndex] = useState(0);
  const [furthestIndex, setFurthestIndex] = useState(0);
  const [showRestoredBanner, setShowRestoredBanner] = useState(false);

  const formRef = useRef(null);
  const stepRefs = useRef(STEPS.map(() => createRef())).current;
  const { loadDraft, saveDraft, clearDraft } = useDraftAutosave(DRAFT_KEY);

  const handleFieldChange = (name, value) => setFields((f) => ({ ...f, [name]: value }));
  const handleCheckboxChange = (name, checked) => setFields((f) => ({ ...f, [name]: checked }));

  const handleAmandemenChange = (value) => {
    const { lampiran, riwayat } = computeAmandemenDerivedState(value);
    setFields((f) => ({ ...f, AMANDEMEN_QTT: value, ...lampiran }));
    setRiwayatRows(riwayat);
  };

  const handleBeritaAcaraChange = (index, field, value) =>
    setBeritaAcaraRows((rows) => rows.map((r, i) => (i === index ? { ...r, [field]: value } : r)));
  const addBeritaAcaraRow = () =>
    setBeritaAcaraRows((rows) => [...rows, { J_DOK: '', NO_BAKP: '', TGL_BAKP: '' }]);
  const removeBeritaAcaraRow = (index) =>
    setBeritaAcaraRows((rows) => rows.filter((_, i) => i !== index));

  const handleRiwayatChange = (index, field, value) =>
    setRiwayatRows((rows) => rows.map((r, i) => (i === index ? { ...r, [field]: value } : r)));
  const removeRiwayatRow = (index) => setRiwayatRows((rows) => rows.filter((_, i) => i !== index));

  const handleFillDummy = () => {
    const { lampiran, riwayat } = computeAmandemenDerivedState(dummyFields.AMANDEMEN_QTT);
    setFields((f) => ({ ...f, ...dummyFields, ...lampiran, ISI_PASAL_24: defaultPoin24 }));
    setBeritaAcaraRows(dummyBeritaAcara.map((r) => ({ ...r })));
    setRiwayatRows(riwayat.map((r, i) => (i === 0 ? { ...r, ...dummyRiwayatOverride } : r)));
  };

  const handleReset = () => {
    if (!window.confirm('Hapus semua data yang sudah diisi dan mulai dari awal?')) return;
    clearDraft();
    setFields(INITIAL_FIELDS);
    setBeritaAcaraRows(INITIAL_BERITA_ACARA);
    setRiwayatRows([]);
    setStepIndex(0);
    setFurthestIndex(0);
    setShowRestoredBanner(false);
  };

  const handlePastePrisma = async () => {
    try {
      const text = await navigator.clipboard.readText();
      const data = JSON.parse(text);

      if (!data.JUDUL_PEKERJAAN && !data.NO_SPB && !data.NAMA_KONTRAKTOR) {
        alert("⚠️ Format data di clipboard tidak dikenali. Pastikan kamu sudah klik 'Salin Data PRISMA' di Ekstensi Chrome.");
        return;
      }

      setFields((prev) => ({
        ...prev,
        JUDUL_PEKERJAAN: data.JUDUL_PEKERJAAN || prev.JUDUL_PEKERJAAN,
        judul_spb: data.JUDUL_PEKERJAAN || prev.judul_spb,
        NO_SPB: data.NO_SPB || prev.NO_SPB,
        NAMA_KONTRAKTOR: data.NAMA_KONTRAKTOR || prev.NAMA_KONTRAKTOR,
        NAMA_TTD_KONTRAKTOR: data.NAMA_TTD_KONTRAKTOR || prev.NAMA_TTD_KONTRAKTOR,
        JABATAN_TTD_KONTRAKTOR: data.JABATAN_TTD_KONTRAKTOR || prev.JABATAN_TTD_KONTRAKTOR,
        HARGA_KONTRAK: data.HARGA_KONTRAK || prev.HARGA_KONTRAK,
        PEJABAT_TTD_AMEN: data.PEKERJA_PERWAKILAN_PERTAMINA || prev.PEJABAT_TTD_AMEN,
        jaminan_opt: (data.JAMINAN_PELAKSANAAN || '').toLowerCase().includes('ada') ? 'ya' : 'tidak',
        MPL_KONTRAK: data.MASA_PENYELESAIAN || prev.MPL_KONTRAK,
        total_MPP_KONTRAK: data.MASA_PENYELESAIAN || prev.total_MPP_KONTRAK,
        satuan_hari_KONTRAK: data.SATUAN_HARI_MASA_PENYELESAIAN || 'Hari Kalender',
        SATUAN_HARI_MPL: data.SATUAN_HARI_MASA_PENYELESAIAN || 'Hari Kalender',
      }));

      alert("✅ Berhasil mengimpor data PRISMA ke dalam Form!");
    } catch (err) {
      alert("❌ Gagal membaca isi clipboard. Pastikan izin akses clipboard sudah diaktifkan.");
    }
  };

  const goToStep = (index) => {
    if (index <= furthestIndex) setStepIndex(index);
  };

  const handleContinue = () => {
    const currentFieldset = stepRefs[stepIndex].current;
    if (currentFieldset && !currentFieldset.reportValidity()) return;
    setStepIndex((i) => Math.min(i + 1, STEPS.length - 1));
    setFurthestIndex((f) => Math.max(f, stepIndex + 1));
  };

  const handleBack = () => setStepIndex((i) => Math.max(i - 1, 0));

  // Deliberately a plain type="button" handler (not type="submit") - triggering
  // submission imperatively avoids a React footgun: if this button's `type`
  // attribute were state-toggled between "button" and "submit" on the same
  // underlying DOM node (e.g. via a ternary at the same tree position), a click
  // that causes that toggle can get reinterpreted as a submit-button click
  // mid-event, firing the form before this button is ever actually pressed.
  // requestSubmit() still runs full native validation and fires onSubmit,
  // unlike the legacy form.submit().
  const handleGenerateClick = () => {
    formRef.current?.requestSubmit();
  };


  const handleSubmit = () => {
    // Native browser POST proceeds after this (no preventDefault) - the ZIP
    // download can't confirm success back to JS, so we clear the draft
    // optimistically the moment a valid submit is fired.
    clearDraft();
  };

  // Restore a saved draft on mount, or compute initial Lampiran suffixes for a fresh form.
  useEffect(() => {
    const draft = loadDraft();
    if (draft) {
      setFields((f) => ({ ...f, ...draft.fields }));
      setBeritaAcaraRows(
        draft.beritaAcaraRows?.length ? draft.beritaAcaraRows : INITIAL_BERITA_ACARA
      );
      setRiwayatRows(draft.riwayatRows || []);
      setStepIndex(draft.stepIndex || 0);
      setFurthestIndex(draft.furthestIndex ?? draft.stepIndex ?? 0);
      setShowRestoredBanner(true);
    } else {
      handleAmandemenChange('');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    saveDraft({ fields, beritaAcaraRows, riwayatRows, stepIndex, furthestIndex });
  }, [fields, beritaAcaraRows, riwayatRows, stepIndex, furthestIndex, saveDraft]);

  const summaryRows = [
    { label: 'Jenis Amandemen', value: fields.AMANDEMEN_QTT, step: 0 },
    { label: 'Judul Pekerjaan', value: fields.JUDUL_PEKERJAAN, step: 0 },
    { label: 'Nomor SPB', value: fields.NO_SPB, step: 0 },
    { label: 'Kontraktor', value: fields.NAMA_KONTRAKTOR, step: 0 },
    { label: 'Judul SPB / Kontrak Awal', value: fields.judul_spb, step: 1 },
    { label: 'Harga Kontrak', value: fields.HARGA_KONTRAK, step: 1 },
    { label: 'Jumlah Berita Acara', value: `${beritaAcaraRows.length} dokumen`, step: 2 },
    {
      label: 'Total MPP',
      value: fields.total_MPP_KONTRAK ? `${fields.total_MPP_KONTRAK} ${fields.satuan_hari_KONTRAK}` : '',
      step: 3,
    },
    {
      label: 'Riwayat Amandemen',
      value: riwayatRows.length ? `${riwayatRows.length} riwayat` : 'Tidak ada',
      step: 3,
    },
    { label: 'Poin Pembayaran', value: fields.poin_pembayaran1, step: 4 },
  ];

  const isLastStep = stepIndex === STEPS.length - 1;

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <Navbar />

      <div className="sticky top-[60px] z-30 border-b border-slate-100 bg-white shadow-sm">
        {showRestoredBanner && (
          <div className="flex items-center justify-between gap-3 bg-brand-light px-4 py-2 text-sm text-brand sm:px-6">
            <span>Draf sebelumnya berhasil dipulihkan.</span>
            <button
              type="button"
              onClick={() => setShowRestoredBanner(false)}
              className="rounded p-1 hover:bg-white/60"
            >
              <X size={14} />
            </button>
          </div>
        )}
        <SummaryBar
          amandemenLabel="Amandemen Waktu"
          judulPekerjaan={fields.JUDUL_PEKERJAAN}
          onFillDummy={handleFillDummy}
          onReset={handleReset}
          onPastePrisma={handlePastePrisma}
        />
        <StepDock steps={STEPS} currentIndex={stepIndex} furthestIndex={furthestIndex} onSelect={goToStep} />
      </div>

      <form ref={formRef} action="/generate-docx" method="POST" onSubmit={handleSubmit} className="flex-1 pb-24">
        <input type="hidden" name="jenis_template" value="amandemen_waktu" />

        <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
          {/* Step 1: Pihak & Legalitas */}
          <fieldset
            ref={stepRefs[0]}
            className={`border-0 p-0 m-0 ${stepIndex === 0 ? 'block' : 'hidden'}`}
          >
            <StepPanel
              color="blue"
              icon={Users}
              title="1. Data Pihak & Legalitas"
              description="Identitas amandemen serta para pihak yang terlibat."
            >
              <label className="flex items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 p-3">
                <input
                  type="checkbox"
                  name="amandemen_lingkup_opt"
                  value="ya"
                  checked={fields.amandemen_lingkup_opt}
                  onChange={(e) => handleCheckboxChange('amandemen_lingkup_opt', e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-brand focus:ring-brand"
                />
                <span className="text-sm font-semibold text-slate-700">
                  Amandemen Lingkup (Generate Lampiran B)
                </span>
              </label>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <SelectField
                  label="Nomor/Identitas Amandemen"
                  name="AMANDEMEN_QTT"
                  value={fields.AMANDEMEN_QTT}
                  onChange={(_, value) => handleAmandemenChange(value)}
                  options={[
                    { value: '', label: '-- Pilih Amandemen --' },
                    { value: 'AMANDEMEN I', label: 'AMANDEMEN I' },
                    { value: 'AMANDEMEN II', label: 'AMANDEMEN II' },
                    { value: 'AMANDEMEN III', label: 'AMANDEMEN III' },
                    { value: 'AMANDEMEN IV', label: 'AMANDEMEN IV' },
                    { value: 'AMANDEMEN V', label: 'AMANDEMEN V' },
                  ]}
                />
                <Field
                  label="Judul Pekerjaan"
                  name="JUDUL_PEKERJAAN"
                  value={fields.JUDUL_PEKERJAAN}
                  onChange={handleFieldChange}
                />
                <Field label="Nomor SPB" name="NO_SPB" value={fields.NO_SPB} onChange={handleFieldChange} />
                <Field
                  label="Bulan Amandemen"
                  name="bulan_amandemen"
                  value={fields.bulan_amandemen}
                  onChange={handleFieldChange}
                />
                <SelectField
                  label="Sebutan Pihak Pertama"
                  name="PERUSAHAAN_OPT"
                  value={fields.PERUSAHAAN_OPT}
                  onChange={handleFieldChange}
                  options={[
                    { value: 'PERUSAHAAN', label: 'PERUSAHAAN' },
                    { value: 'PIHAK PERTAMA', label: 'PIHAK PERTAMA' },
                  ]}
                />
                <Field
                  label="Nama Pejabat TTD Perusahaan"
                  name="PEJABAT_TTD_AMEN"
                  value={fields.PEJABAT_TTD_AMEN}
                  onChange={handleFieldChange}
                />
                
                <SearchableField
  label="Jabatan Pejabat Perusahaan"
  name="JABATAN_TTD_AMEN"
  value={fields.JABATAN_TTD_AMEN}
  onChange={handleFieldChange}
  options={OPSI_JABATAN_PERUSAHAAN}
  placeholder="Cari atau ketik jabatan..."
/>
                
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-sm font-medium text-slate-700">
                    Alamat Kontraktor
                  </label>
                  <textarea
                    name="alamat_kontraktor"
                    rows={2}
                    required
                    value={fields.alamat_kontraktor}
                    onChange={(e) => handleFieldChange('alamat_kontraktor', e.target.value)}
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
                  />
                </div>
                <SelectField
                  label="Sebutan Pihak Kedua"
                  name="KONTRAKTOR_OPT"
                  value={fields.KONTRAKTOR_OPT}
                  onChange={handleFieldChange}
                  options={[
                    { value: 'KONTRAKTOR', label: 'KONTRAKTOR' },
                    { value: 'PIHAK KEDUA', label: 'PIHAK KEDUA' },
                    { value: 'KONSULTAN', label: 'KONSULTAN' },
                  ]}
                />
                <Field
                  label="Nama TTD Kontraktor"
                  name="NAMA_TTD_KONTRAKTOR"
                  value={fields.NAMA_TTD_KONTRAKTOR}
                  onChange={handleFieldChange}
                />
                <Field
                  label="Jabatan TTD Kontraktor"
                  name="JABATAN_TTD_KONTRAKTOR"
                  value={fields.JABATAN_TTD_KONTRAKTOR}
                  onChange={handleFieldChange}
                />
                <Field
                  label="Nama Kontraktor"
                  name="NAMA_KONTRAKTOR"
                  value={fields.NAMA_KONTRAKTOR}
                  onChange={handleFieldChange}
                />
              </div>
            </StepPanel>
          </fieldset>

          {/* Step 2: Referensi Kontrak Utama */}
          <fieldset
            ref={stepRefs[1]}
            className={`border-0 p-0 m-0 ${stepIndex === 1 ? 'block' : 'hidden'}`}
          >
            <StepPanel
              color="purple"
              icon={FileText}
              title="2. Referensi Kontrak Utama"
              description="Data kontrak/SPB awal yang diamandemen."
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field
                  label="Judul SPB / Kontrak Awal"
                  name="judul_spb"
                  value={fields.judul_spb}
                  onChange={handleFieldChange}
                />
                <SelectField
                  label="Apakah Proyek Menggunakan Jaminan Pelaksanaan?"
                  name="jaminan_opt"
                  value={fields.jaminan_opt}
                  onChange={handleFieldChange}
                  options={[
                    { value: 'ya', label: 'Ya (Wajib Serahkan Jaminan Pengganti)' },
                    { value: 'tidak', label: 'Tidak Ada Jaminan Pelaksanaan' },
                  ]}
                />
                <Field
                  label="Tanggal SPB / Kontrak Awal"
                  name="tanggal_spb"
                  value={fields.tanggal_spb}
                  onChange={handleFieldChange}
                />
                <Field
                  label="Harga Kontrak"
                  name="HARGA_KONTRAK"
                  type="number"
                  value={fields.HARGA_KONTRAK}
                  onChange={handleFieldChange}
                />
                <Field
                  label="Lampiran B Suffix"
                  name="Lampiran_B"
                  value={fields.Lampiran_B}
                  onChange={handleFieldChange}
                  readOnly
                  required={false}
                />
                <Field
                  label="Lampiran C Suffix"
                  name="Lampiran_C"
                  value={fields.Lampiran_C}
                  onChange={handleFieldChange}
                  readOnly
                  required={false}
                />
                <Field
                  label="Lampiran D Suffix"
                  name="Lampiran_D"
                  value={fields.Lampiran_D}
                  onChange={handleFieldChange}
                  readOnly
                  required={false}
                />
                <SelectField
                  label="Jenis Kontrak Pokok"
                  name="jenis_kontrak_opt"
                  value={fields.jenis_kontrak_opt}
                  onChange={handleFieldChange}
                  options={[
                    { value: 'unit_price', label: "Unit Price Contract (Pakai kata 'maksimal')" },
                    { value: 'lumpsum', label: "Lumpsum Contract (Tanpa kata 'maksimal')" },
                  ]}
                />
              </div>
            </StepPanel>
          </fieldset>

          {/* Step 3: Berita Acara */}
          <fieldset
            ref={stepRefs[2]}
            className={`border-0 p-0 m-0 ${stepIndex === 2 ? 'block' : 'hidden'}`}
          >
            <StepPanel
              color="green"
              icon={ShieldCheck}
              title="3. Dasar Perubahan (Berita Acara)"
              description="Dokumen-dokumen yang mendasari amandemen ini."
            >
              <div className="space-y-3">
                {beritaAcaraRows.map((row, index) => (
                  <BeritaAcaraRow
                    key={index}
                    index={index}
                    row={row}
                    onChange={handleBeritaAcaraChange}
                    onRemove={removeBeritaAcaraRow}
                    removable={index > 0}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={addBeritaAcaraRow}
                className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300 px-4 py-2 text-sm font-semibold text-emerald-600 transition hover:bg-emerald-50"
              >
                <PlusCircle size={16} /> Tambah Baris Berita Acara
              </button>
            </StepPanel>
          </fieldset>

          {/* Step 4: Parameter Waktu & Durasi */}
          <fieldset
            ref={stepRefs[3]}
            className={`border-0 p-0 m-0 ${stepIndex === 3 ? 'block' : 'hidden'}`}
          >
            <StepPanel
              color="orange"
              icon={CalendarRange}
              title="4. Parameter Waktu & Durasi"
              description="Sesuai urutan Lampiran D."
            >
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <span className="mb-3 inline-block rounded-full bg-brand px-3 py-1 text-xs font-bold text-white">
                  1. Total Masa Penyelesaian (Induk Pasal 3)
                </span>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field
                    label="Total MPP (MPL + MPA Baru)"
                    name="total_MPP_KONTRAK"
                    type="number"
                    placeholder="Contoh: 356"
                    value={fields.total_MPP_KONTRAK}
                    onChange={handleFieldChange}
                  />
                  <Field
                    label="Satuan Waktu MPP"
                    name="satuan_hari_KONTRAK"
                    value={fields.satuan_hari_KONTRAK}
                    onChange={handleFieldChange}
                  />
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <span className="mb-3 inline-block rounded-full bg-emerald-500 px-3 py-1 text-xs font-bold text-white">
                  2. Data Kontrak Awal (Poin a)
                </span>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  <Field
                    label="Durasi Awal (MPL)"
                    name="MPL_KONTRAK"
                    type="number"
                    placeholder="Contoh: 180"
                    value={fields.MPL_KONTRAK}
                    onChange={handleFieldChange}
                  />
                  <Field
                    label="Satuan Waktu"
                    name="SATUAN_HARI_MPL"
                    value={fields.SATUAN_HARI_MPL}
                    onChange={handleFieldChange}
                  />
                  <Field
                    label="Tanggal Mulai Awal"
                    name="tgl_start_kontrak"
                    placeholder="Contoh: 20 Januari 2026"
                    value={fields.tgl_start_kontrak}
                    onChange={handleFieldChange}
                  />
                  <Field
                    label="Tanggal Selesai Awal"
                    name="tgl_selesai_kontrak"
                    placeholder="Contoh: 18 Juli 2026"
                    value={fields.tgl_selesai_kontrak}
                    onChange={handleFieldChange}
                  />
                </div>
              </div>

              {riwayatRows.length > 0 && (
                <div className="space-y-3">
                  {riwayatRows.map((row, index) => (
                    <RiwayatRow
                      key={index}
                      index={index}
                      row={row}
                      namaAmandemen={row.namaAmandemen}
                      onChange={handleRiwayatChange}
                      onRemove={removeRiwayatRow}
                    />
                  ))}
                </div>
              )}

              <div className="rounded-xl border border-teal-200 bg-teal-50 p-4">
                <span className="mb-3 inline-block rounded-full bg-teal-500 px-3 py-1 text-xs font-bold text-white">
                  3. Periode Amandemen Saat Ini (Poin Akhir)
                </span>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field
                    label="Tanggal Mulai Perpanjangan"
                    name="tgl_start_amandemen"
                    placeholder="Contoh: 25 Agustus 2026"
                    value={fields.tgl_start_amandemen}
                    onChange={handleFieldChange}
                  />
                  <Field
                    label="Tanggal Selesai Perpanjangan"
                    name="tgl_selesai_amandemen"
                    placeholder="Contoh: 02 Oktober 2026"
                    value={fields.tgl_selesai_amandemen}
                    onChange={handleFieldChange}
                  />
                  <Field
                    label="Tambahan Waktu"
                    name="tambah_hari"
                    type="number"
                    placeholder="Contoh: 45"
                    value={fields.tambah_hari}
                    onChange={handleFieldChange}
                  />
                  <Field
                    label="Satuan Waktu"
                    name="SATUAN_HARI"
                    value={fields.SATUAN_HARI}
                    onChange={handleFieldChange}
                  />
                  <SelectField
                    label="Status Denda"
                    name="denda_opt"
                    value={fields.denda_opt}
                    onChange={handleFieldChange}
                    className="sm:col-span-2"
                    options={[
                      { value: 'tanpa dikenakan denda', label: 'Tanpa Pengenaan Denda' },
                      {
                        value: 'dengan dikenakan denda keterlambatan sesuai ketentuan Kontrak',
                        label: 'Dengan Denda Keterlambatan',
                      },
                    ]}
                  />
                </div>
              </div>
            </StepPanel>
          </fieldset>

          {/* Step 5: Lampiran C */}
          <fieldset
            ref={stepRefs[4]}
            className={`border-0 p-0 m-0 ${stepIndex === 4 ? 'block' : 'hidden'}`}
          >
            <StepPanel
              color="red"
              icon={Receipt}
              title="5. Kustomisasi Lampiran C"
              description="Persyaratan pembayaran."
            >
              <Field
                label="Target Ayat / Pasal Pembayaran"
                name="poin_pembayaran1"
                placeholder="Contoh: 2.4 atau 2.1"
                value={fields.poin_pembayaran1}
                onChange={handleFieldChange}
              />
              <p className="-mt-3 text-xs text-slate-400">
                Akan mengisi parameter {'{poin_pembayaran1}'} di template.
              </p>
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">
                  Rincian Berkas Persyaratan Dokumen Pembayaran
                </label>
                <textarea
                  name="ISI_PASAL_24"
                  rows={12}
                  required
                  value={fields.ISI_PASAL_24}
                  onChange={(e) => handleFieldChange('ISI_PASAL_24', e.target.value)}
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-3 font-mono text-[13px] leading-relaxed focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
                />
              </div>
            </StepPanel>
          </fieldset>

          {/* Step 6: Review & Generate */}
          <fieldset
            ref={stepRefs[5]}
            className={`border-0 p-0 m-0 ${stepIndex === 5 ? 'block' : 'hidden'}`}
          >
            <StepPanel
              color="brand"
              icon={CheckCircle2}
              title="6. Review & Generate"
              description="Periksa kembali ringkasan sebelum membuat berkas."
            >
              <ul className="divide-y divide-slate-100 overflow-hidden rounded-xl border border-slate-100">
                {summaryRows.map((row) => (
                  <li key={row.label}>
                    <button
                      type="button"
                      onClick={() => goToStep(row.step)}
                      className="flex w-full items-center justify-between gap-4 px-4 py-3 text-left text-sm transition hover:bg-slate-50"
                    >
                      <span className="text-slate-500">{row.label}</span>
                      <span className="font-semibold text-slate-800">
                        {row.value || <span className="italic text-slate-300">Belum diisi</span>}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
              <p className="text-sm text-slate-500">
                Klik salah satu baris di atas untuk kembali dan mengeditnya. Setelah yakin,
                tekan tombol <strong>Generate &amp; Download ZIP</strong> di bawah untuk membuat
                seluruh berkas.
              </p>
            </StepPanel>
          </fieldset>
        </div>

        <div className="fixed bottom-0 left-0 right-0 z-30 border-t border-slate-100 bg-white/95 backdrop-blur">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6">
            <button
              type="button"
              onClick={handleBack}
              disabled={stepIndex === 0}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 px-5 py-2.5 text-sm font-bold text-slate-600 transition hover:border-brand hover:text-brand disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft size={16} /> Back
            </button>

            {isLastStep ? (
              <button
                type="button"
                onClick={handleGenerateClick}
                className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-6 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-700"
              >
                <Archive size={16} /> Generate &amp; Download ZIP
              </button>
            ) : (
              <button
                type="button"
                onClick={handleContinue}
                className="inline-flex items-center gap-1.5 rounded-full bg-brand px-6 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-brand-dark"
              >
                Continue <ChevronRight size={16} />
              </button>
            )}
          </div>
        </div>
      </form>

      <Footer />
    </div>
  );
}
