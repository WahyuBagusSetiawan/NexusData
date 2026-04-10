const express = require('express');
const app = express();

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Data sementara (JSON)
let dataMahasiswa = [
    { id: 1, nama: "Budi", nim: "12345", prodi: "Informatika" },
    { id: 2, nama: "Ani", nim: "12346", prodi: "Sistem Informasi" }
];

// 1. Halaman Utama (Tabel)
app.get('/', (req, res) => {
    res.render('index');
});

// API untuk DataTables (Mengirim JSON)
app.get('/api/mahasiswa', (req, res) => {
    res.json({ data: dataMahasiswa });
});

// 2. Halaman Form Tambah
app.get('/tambah', (req, res) => {
    res.render('tambah');
});

// Proses Tambah Data (Create)
app.post('/simpan', (req, res) => {
    const baru = { id: Date.now(), ...req.body };
    dataMahasiswa.push(baru);
    res.redirect('/');
});

// Proses Hapus (Delete)
app.get('/hapus/:id', (req, res) => {
    dataMahasiswa = dataMahasiswa.filter(m => m.id != req.params.id);
    res.redirect('/');
});

app.listen(3000, () => console.log('Server nyala di http://localhost:3000'));