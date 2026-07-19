// Ported from the original inline <script> in views/viewWaktu.html.
// NOTE: the original dummy-fill script tried to set input[name="tambah_hari_amen1"]
// (and its _amen1 siblings) which never existed in the DOM (the real riwayat
// fields are named tambah_hari_riwayat[] etc.) - that threw and silently aborted
// the rest of the fill (Total MPP, dates, ISI_PASAL_24 reset never ran). Fixed here
// to target the actual riwayat row instead.

export const defaultPoin24 = `2.4.1   Invoice asli dinyatakan dalam mata uang Rupiah.
2.4.2   Kuitansi
2.4.3   Laporan Kemajuan Pekerjaan
2.4.4   Berita Acara Serah Terima Barang/Jasa
2.4.5   Berita Acara Serah Terima Pekerjaan Pertama (BASTP-I) asli yang telah ditandatangani PARA PIHAK sesuai otorisasi yang berlaku untuk termin pertama dan melampirkan Hasil Evaluasi Akhir Sementara CSMS yang telah ditandatangani oleh Pelaksana Pekerjaan, Pengawas Pelaksana Pekerjaan dan HSE Pertamina sesuai data yang telah dimasukkan dalam entry sheet.
2.4.6   Berita Acara Serah Terima Pekerjaan Kedua (BASTP-II) asli yang telah ditandatangani PARA PIHAK sesuai otorisasi yang berlaku untuk termin kedua dan
2.4.7   Form Laporan Verifikasi capaian TKDN yang ditandatangani oleh PERSONIL  PERUSAHAAN yang berkualifikasi sebagai verifikator dengan melampirkan bukti sertifikat    verifikator yang dikeluarkan oleh Lembaga yang berwenang
2.4.8   Dokumen Persetujuan Pembayaran (Payment Approval) yang telah disetujui oleh Pejabat yang berwenang sesuai dengan otorisasi.
2.4.9   Melampirkan Lampiran C dan D KONTRAK ini untuk pengadaan jasa.
2.4.10  E-Faktur/Faktur Pajak (dalam hal KONTRAKTOR merupakan penyedia barang/jasa dalam negeri atau Bentuk Usaha Tetap);
2.4.11  Surat Keterangan Non Pengusaha Kena Pajak (Non PKP) (bila ada)
2.4.12  Sertifikat Badan Usaha Konstruksi sebagai tanda bukti pengakuan terhadap klasifikasi dan kualifikasi atas kemampuan badan usaha Jasa Konstruksi termasuk hasil penyetaraan kemampuan badan usaha Jasa Konstruksi asing, sesuai ketentuan terkait jasa konstruksi (bila ada).
2.4.13  Salinan Jaminan uang muka, jaminan pelaksanaan pengganti dan jaminan pemeliharaan pengganti yang telah tervalidasi oleh PERUSAHAAN (jika ada)
2.4.14  Salinan jaminan uang muka, jaminan pelaksanaan, dan jaminan pemeliharaan yang telah tervalidasi oleh PERUSAHAAN (jika ada).
2.4.15  Bukti Pembayaran BPJS Ketenagakerjaan untuk PERSONIL KONTRAKTOR.
2.4.16  Kartu Catatan Pembayaran (khusus untuk pembayaran bertahap)
;`;

export const dummyFields = {
  AMANDEMEN_QTT: 'AMANDEMEN II',
  jenis_kontrak_opt: 'unit_price',
  amandemen_lingkup_opt: true,
  JUDUL_PEKERJAAN: 'Pengadaan Implementasi Server Cloud Multi-Zone Global',
  NO_SPB: '015/SPB-IT/DIR/I/2026',
  bulan_amandemen: 'Juli 2026',
  PERUSAHAAN_OPT: 'PERUSAHAAN',
  PEJABAT_TTD_AMEN: 'Ahmad Subarjo, M.Kom',
  JABATAN_TTD_AMEN: 'VP Information Technology Infrastructure',
  NAMA_KONTRAKTOR: 'PT Sinergi Teknologi Nusantara',
  alamat_kontraktor: 'Jl. Jenderal Sudirman No. 45, Jakarta Selatan',
  KONTRAKTOR_OPT: 'KONTRAKTOR',
  NAMA_TTD_KONTRAKTOR: 'Budi Hartono',
  JABATAN_TTD_KONTRAKTOR: 'Direktur Utama',
  judul_spb: 'Perjanjian Kerja Sama Distribusi Data Internet Premium',
  tanggal_spb: '15 Januari 2026',
  HARGA_KONTRAK: '6500000000',
  poin_pembayaran1: '2.4',
  MPL_KONTRAK: '180',
  tgl_start_kontrak: '20 Januari 2026',
  tgl_selesai_kontrak: '18 Juli 2026',
  tambah_hari: '45',
  denda_opt: 'tanpa dikenakan denda',
  total_MPP_KONTRAK: '255',
  satuan_hari_KONTRAK: 'Hari Kalender',
  tgl_start_amandemen: '19 Agustus 2026',
  tgl_selesai_amandemen: '02 Oktober 2026',
};

export const dummyBeritaAcara = [
  {
    J_DOK: 'Berita Acara Kesepakatan Bersama',
    NO_BAKP: '002/BA-KONTRAK/IT/2026',
    TGL_BAKP: '01 Juli 2026',
  },
  {
    J_DOK: 'Berita Acara Analisa Teknis Lapangan',
    NO_BAKP: '142/BA-ANL/TECH/VI/2026',
    TGL_BAKP: '22 Juni 2026',
  },
  {
    J_DOK: 'Berita Acara Negosiasi Harga Perubahan',
    NO_BAKP: '09/BA-NEGO/PROC/2026',
    TGL_BAKP: '29 Juni 2026',
  },
];

// Applies to riwayat row index 0 (history for AMANDEMEN I, since dummy selects AMANDEMEN II).
export const dummyRiwayatOverride = {
  tambah_hari_riwayat: '30',
  tgl_start_riwayat: '19 Juli 2026',
  tgl_selesai_riwayat: '18 Agustus 2026',
  denda_riwayat_opt: 'dengan_denda',
};
