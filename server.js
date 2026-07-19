const express = require('express');
const path = require('path');
const waktuController = require('./waktuController');

const app = express();
const PORT = 3000;

// MIDDLEWARE WAJIB: Biar Express bisa ngebaca kiriman data form HTML dan array []
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Sediakan akses folder views dan berkas statis
app.use(express.static(path.join(__dirname)));

// Jalur GET Halaman Utama (Pilihan Menu Button)
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

// Jalur GET Form Amandemen Waktu (Redirect dari Menu Button)
app.get('/amandemen-waktu', waktuController.renderFormWaktu);

// Jalur POST Proses File Word Bundling .ZIP
app.post('/generate-docx', waktuController.generateDocxWaktu);
app.post('/generate-docx-waktu', waktuController.generateDocxWaktu);

app.listen(PORT, () => {
    console.log(`=============================================`);
    console.log(`🚀 Server berjalan mulus di http://localhost:${PORT}`);
    console.log(`=============================================`);
});