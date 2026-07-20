const express = require('express');
const path = require('path');
const waktuController = require('./waktuController');

const app = express();
const PORT = 3000;

// MIDDLEWARE WAJIB: Biar Express bisa ngebaca kiriman data form HTML dan array []
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Sediakan akses ke berkas statis hasil build React (frontend/dist), bukan seluruh repo root
const clientDist = path.join(__dirname, 'frontend', 'dist');
app.use(express.static(clientDist));

// Jalur POST Proses File Word Bundling .ZIP
app.post('/generate-docx', waktuController.generateDocxWaktu);
app.post('/generate-docx-waktu', waktuController.generateDocxWaktu);


// Fallback SPA: rute GET lain (mis. /amandemen-waktu, atau refresh langsung di rute itu)
// diserahkan ke React Router lewat index.html hasil build.
app.get('*', (req, res) => {
    res.sendFile(path.join(clientDist, 'index.html'));
});

app.listen(PORT, () => {
    console.log(`=============================================`);
    console.log(`🚀 Server berjalan mulus di http://localhost:${PORT}`);
    console.log(`=============================================`);
});