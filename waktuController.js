const fs = require('fs');
const path = require('path');
const PizZip = require('pizzip');
const Docxtemplater = require('docxtemplater');

function fungsiTerbilang(angka) {
    const bilangan = ["", "satu", "dua", "tiga", "empat", "lima", "enam", "tujuh", "delapan", "sembilan", "sepuluh", "sebelas"];
    let temp = "";
    const n = Math.floor(angka);
    if (n < 12) { temp = " " + bilangan[n]; } 
    else if (n < 20) { temp = fungsiTerbilang(n - 10) + " belas"; } 
    else if (n < 100) { temp = fungsiTerbilang(n / 10) + " puluh" + fungsiTerbilang(n % 10); } 
    else if (n < 200) { temp = " seratus" + fungsiTerbilang(n - 100); } 
    else if (n < 1000) { temp = fungsiTerbilang(n / 100) + " ratus" + fungsiTerbilang(n % 100); } 
    else if (n < 2000) { temp = " seribu" + fungsiTerbilang(n - 1000); } 
    else if (n < 1000000) { temp = fungsiTerbilang(n / 1000) + " ribu" + fungsiTerbilang(n % 1000); } 
    else if (n < 1000000000) { temp = fungsiTerbilang(n / 1000000) + " juta" + fungsiTerbilang(n % 1000000); } 
    else if (n < 1000000000000) { temp = fungsiTerbilang(n / 1000000000) + " miliar" + fungsiTerbilang(n % 1000000000); } 
    else if (n < 1000000000000000) { temp = fungsiTerbilang(n / 1000000000000) + " triliun" + fungsiTerbilang(n % 1000000000000); }
    return temp;
}

function formatRupiahDanTerbilang(inputAngka) {
    const angkaMurni = parseInt(inputAngka, 10); 
    if (isNaN(angkaMurni)) return inputAngka; 
    const formatUang = "Rp" + angkaMurni.toLocaleString('id-ID') + ",-";
    const teksTerbilang = "(" + fungsiTerbilang(angkaMurni).trim() + " rupiah)";
    return `${formatUang} ${teksTerbilang}`;
}

// Fungsi baru untuk format "180 (seratus delapan puluh)"
function formatAngkaDanTerbilang(inputAngka) {
    const angkaMurni = parseInt(inputAngka, 10);
    if (isNaN(angkaMurni)) return inputAngka; // Kalau yang diinput teks, biarin aja
    const teksTerbilang = fungsiTerbilang(angkaMurni).trim();
    return `${angkaMurni} (${teksTerbilang})`;
}

exports.generateDocxWaktu = (req, res) => {
    try {
        console.log("=== PROSES GENERATE ZIP INTEGRASI LAMPIRAN B ===");

        const folderTemplate = path.resolve(__dirname, 'templates', 'amandemen_waktu');
        const pathPokok = path.join(folderTemplate, 'amandemen_waktu.docx');
        const pathLampiranB = path.join(folderTemplate, 'b_waktu.docx'); // File Baru Lu
        const pathLampiranC = path.join(folderTemplate, 'c_waktu.docx');
        const pathLampiranD = path.join(folderTemplate, 'd_waktu.docx');
        
        if (!fs.existsSync(pathPokok)) {
            return res.status(404).send(`Error: Template pokok tidak ditemukan.`);
        }

        let jDok = req.body.J_DOK || req.body['J_DOK[]'] || [];
        let noBakp = req.body.NO_BAKP || req.body['NO_BAKP[]'] || [];
        let tglBakp = req.body.TGL_BAKP || req.body['TGL_BAKP[]'] || [];

        if (!Array.isArray(jDok)) jDok = [jDok];
        if (!Array.isArray(noBakp)) noBakp = [noBakp];
        if (!Array.isArray(tglBakp)) tglBakp = [tglBakp];

        const listBeritaAcara = jDok.map((item, index) => ({
            J_DOK: item,
            NO_BAKP: noBakp[index] || '',
            TGL_BAKP: tglBakp[index] || ''
        }));

        const hargaTerformat = formatRupiahDanTerbilang(req.body.HARGA_KONTRAK);
        
        // --- 1. TANGKAP ARRAY RIWAYAT AMANDEMEN MASA LALU ---
        let namaAmenArr = req.body['nama_amandemen_riwayat[]'] || req.body.nama_amandemen_riwayat || [];
        let tambahHariArr = req.body['tambah_hari_riwayat[]'] || req.body.tambah_hari_riwayat || [];
        let startArr = req.body['tgl_start_riwayat[]'] || req.body.tgl_start_riwayat || [];
        let selesaiArr = req.body['tgl_selesai_riwayat[]'] || req.body.tgl_selesai_riwayat || [];
        let dendaArr = req.body['denda_riwayat_opt[]'] || req.body.denda_riwayat_opt || [];

        // Amankan jika datanya cuma 1 string (biar pasti jadi array)
        if (!Array.isArray(namaAmenArr)) namaAmenArr = [namaAmenArr];
        if (!Array.isArray(tambahHariArr)) tambahHariArr = [tambahHariArr];
        if (!Array.isArray(startArr)) startArr = [startArr];
        if (!Array.isArray(selesaiArr)) selesaiArr = [selesaiArr];
        if (!Array.isArray(dendaArr)) dendaArr = [dendaArr];

        // --- 2. LOOPING MAP ARRAY KE FORMAT DOCXTEMPLATER SEKALIGUS MENGHITUNG TOTAL HARI ---
        let totalHariRiwayat = 0;
        const arrayRiwayatWaktu = namaAmenArr.map((nama, index) => {
            const hariTambahan = parseInt(tambahHariArr[index], 10) || 0;
            totalHariRiwayat += hariTambahan; 
            
            return {
                nama_amandemen_riwayat: nama,
                tambah_hari_riwayat: formatAngkaDanTerbilang(hariTambahan), 
                tgl_start_riwayat: startArr[index] || '',
                tgl_selesai_riwayat: selesaiArr[index] || '',
                // 🔥 PASTIIN BARIS INI ADA CO 🔥
                satuan_hari_riwayat: req.body.SATUAN_HARI_MPL, 
                // 🔥 🔥 🔥 🔥 🔥 🔥 🔥 🔥 🔥
                denda_riwayat: dendaArr[index] === 'dengan_denda' 
                    ? 'dengan pengenaan denda' 
                    : 'tanpa pengenaan denda'
            };
        });

        // --- 3. AKUMULASI TOTAL MPP BARU (Awal + Total Riwayat Lalu + Amandemen Saat Ini) ---
        const mplAwal = parseInt(req.body.MPL_KONTRAK, 10) || 0;
        const tambahSekarang = parseInt(req.body.tambah_hari, 10) || 0;
        const totalMplBaru = mplAwal + totalHariRiwayat + tambahSekarang;

       const formData = {
            AMANDEMEN_QTT: req.body.AMANDEMEN_QTT,
            JUDUL_PEKERJAAN: req.body.JUDUL_PEKERJAAN,
            NO_SPB: req.body.NO_SPB,
            bulan_amandemen: req.body.bulan_amandemen,
            TGL_BAKP: tglBakp[0] || '', 

            is_lingkup: req.body.amandemen_lingkup_opt === 'ya' || req.body.amandemen_lingkup_opt === true,
            "is_lingkup?": req.body.amandemen_lingkup_opt === 'ya' || req.body.amandemen_lingkup_opt === true,

            NAMA_KONTRAKTOR: req.body.NAMA_KONTRAKTOR,
            alamat_kontraktor: req.body.alamat_kontraktor,
            judul_spb: req.body.judul_spb,
            tanggal_spb: req.body.tanggal_spb,
            HARGA_KONTRAK: hargaTerformat, 
            
            PEJABAT_TTD_AMEN: req.body.PEJABAT_TTD_AMEN,
            JABATAN_TTD_AMEN: req.body.JABATAN_TTD_AMEN,
            NAMA_TTD_KONTRAKTOR: req.body.NAMA_TTD_KONTRAKTOR,
            JABATAN_TTD_KONTRAKTOR: req.body.JABATAN_TTD_KONTRAKTOR,
            list_ba: listBeritaAcara, 

            // --- DATA DARI KONTRAK AWAL ---
            MPL_KONTRAK: formatAngkaDanTerbilang(req.body.MPL_KONTRAK), // <-- UBAH DISINI
            SATUAN_HARI_MPL: req.body.SATUAN_HARI_MPL,
            tgl_start_kontrak: req.body.tgl_start_kontrak,
            tgl_selesai_kontrak: req.body.tgl_selesai_kontrak,

            // 🔥 INJECT ARRAY RIWAYAT UNTUK DILOOPING DI WORD 🔥
            list_riwayat_waktu: arrayRiwayatWaktu,
            
            // --- DATA AMANDEMEN SEKARANG ---
            tambah_hari: formatAngkaDanTerbilang(req.body.tambah_hari), // <-- UBAH DISINI
            SATUAN_HARI: req.body.SATUAN_HARI,
            tgl_start_amandemen: req.body.tgl_start_amandemen,
            tgl_selesai_amandemen: req.body.tgl_selesai_amandemen,
            "denda?": req.body.denda_opt,

            // --- HASIL AKUMULASI OTOMATIS (TERKONEKSI KE POIN 3.1.1) ---
            total_MPP_KONTRAK: formatAngkaDanTerbilang(req.body.total_MPP_KONTRAK), // <-- UBAH DISINI
            satuan_hari_KONTRAK: req.body.satuan_hari_KONTRAK,
            MPL_KONTRAK_AMANDEMEN: formatAngkaDanTerbilang(totalMplBaru.toString()), // <-- UBAH DISINI
            SATUAN_HARI_MPL_KONTRAK_AMANDEMEN: req.body.SATUAN_HARI_MPL,

            poin_pembayaran1: req.body.poin_pembayaran1 || '2.4',
            "PERUSAHAAN?": req.body.PERUSAHAAN_OPT,
            "KONTRAKTOR?": req.body.KONTRAKTOR_OPT,
            
            // Mapping tag Suffix Tanda Tanya (?) Word untuk Lampiran B, C, D
            "Lampiran_B?": req.body.Lampiran_B || 'Lampiran B',
            "Lampiran_C?": req.body.Lampiran_C || 'Lampiran C',
            "Lampiran_D?": req.body.Lampiran_D || 'Lampiran D',

            // Logika Kondisional (Jaminan & Maksimal)
            pakai_jaminan: req.body.jaminan_opt === 'ya',
            is_unit_price: req.body.jenis_kontrak_opt === 'unit_price',
            
            POIN_24_TEXT: req.body.ISI_PASAL_24 || req.body.POIN_24_TEXT || '',
            ISI_PASAL_24: req.body.ISI_PASAL_24 || req.body.POIN_24_TEXT || ''
        };

        function dapatkanBufferWord(lokasiFile) {
            const content = fs.readFileSync(lokasiFile, 'binary');
            const zip = new PizZip(content);
            const doc = new Docxtemplater(zip, { paragraphLoop: true, linebreaks: true });
            doc.render(formData);
            return doc.getZip().generate({ type: 'nodebuffer', compression: 'DEFLATE' });
        }

        const bufferPokok = dapatkanBufferWord(pathPokok);
        const bufferC = fs.existsSync(pathLampiranC) ? dapatkanBufferWord(pathLampiranC) : null;
        const bufferD = fs.existsSync(pathLampiranD) ? dapatkanBufferWord(pathLampiranD) : null;
        
        // Cek kondisi file Lampiran B (Hanya diproses jika file fisik ada DAN checkbox dicentang user)
        const userMintaLampiranB = req.body.amandemen_lingkup_opt === 'ya';
        const bufferB = (fs.existsSync(pathLampiranB) && userMintaLampiranB) ? dapatkanBufferWord(pathLampiranB) : null;

        // BUNDLING ZIP UTAMA
        const zipOutput = new PizZip();
        zipOutput.file('01_Pokok_Amandemen_Waktu.docx', bufferPokok);
        
        // Jika checkbox dicentang, file Lampiran B disisipkan ke dalam ZIP
        if (bufferB) zipOutput.file('02_Lampiran_B_Spesifikasi_Teknis.docx', bufferB);
        if (bufferC) zipOutput.file('03_Lampiran_C_Perubahan_Lingkup.docx', bufferC);
        if (bufferD) zipOutput.file('04_Lampiran_D_Time_Schedule.docx', bufferD);

        const zipFinalBuffer = zipOutput.generate({ type: 'nodebuffer', compression: 'DEFLATE' });

        res.setHeader('Content-Type', 'application/zip');
        res.setHeader('Content-Disposition', 'attachment; filename=Bundel_Amandemen_Waktu.zip');
        res.end(zipFinalBuffer);

    } catch (error) {
        console.error("Error total eksekusi sistem:", error);
        res.status(500).send('Terjadi kesalahan internal pada bundel berkas amandemen.');
    }
};